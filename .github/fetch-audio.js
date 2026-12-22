#!/usr/bin/env node
/* =========================================================
   مِحْرَاب — تنزيل الأصوات الأساسية الخمسة وصوت التكبير أثناء البناء وحفظها محلياً في www/audio/

   المصدر الوحيد للحقيقة هو www/ibadah.js نفسه:
     - MUEZZIN_LIBRARY        : مفتاح كل مؤذن + رابط ملفه الصوتي
     - BUNDLED_NATIVE_SOUNDS  : الأصوات الأساسية المدمجة داخل التطبيق (5 فقط): الحرم المكي الملا، الحرم النبوي،
                                مشاري العفاسي، عبد الباسط عبد الصمد، ناصر القطامي
   لا يُنزَّل هنا سوى هذه الخمسة + التكبير. باقي المؤذنين يحمّلهم المستخدم من داخل التطبيق بزر «⬇️ تحميل الصوت»
   إلى ذاكرة التطبيق المحلية (IndexedDB) فلا يزيدون حجم الـ APK.
   فيُحفظ كل ملف باسم مفتاحه تماماً (www/audio/{المفتاح}.mp3) ولا يمكن أن تختلف الأسماء عن المكتبة.

   المخرجات:
     www/audio/{المفتاح}.mp3   لكل صوت أساسي (5 ملفات)
     www/audio/takbeer.mp3     صوت التكبير البشري (أول "الله أكبر، الله أكبر" من أذان حقيقي)
     www/audio/manifest.json   قائمة ما نزل فعلاً + remote: الرابط المباشر الذي نجح تنزيله لكل مؤذن (يقرؤها التطبيق: المحلي أولاً ثم هذا الرابط احتياطاً)
     audio-report.json         تقرير للتدقيق (خارج www فلا يدخل التطبيق)

   متغيرات البيئة:
     ALLOW_MISSING_AUDIO=true  لا يفشل البناء إذا تعذّر تنزيل بعض الملفات (الافتراضي: يفشل بصراحة)
     AUDIO_HOST_OVERRIDE=URL   لاستبدال https://audio.islamweb.net عند الاختبار المحلي فقط
   ========================================================= */
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = process.cwd();
const SRC = path.join(ROOT, 'www', 'ibadah.js');
const OUT_DIR = path.join(ROOT, 'www', 'audio');
const REPORT = path.join(ROOT, 'audio-report.json');

const ALLOW_MISSING = String(process.env.ALLOW_MISSING_AUDIO || '').toLowerCase() === 'true';
const HOST_OVERRIDE = (process.env.AUDIO_HOST_OVERRIDE || '').replace(/\/+$/, '');
const EXPECTED_BUNDLED = 5;
const MIN_BYTES = 20000;
const MIN_SECONDS = 4;
const CONCURRENCY = 2;
const ATTEMPTS = 4;
const TIMEOUT_MS = 120000;
const TAKBEER_SECONDS = 7;
const TAKBEER_SOURCES = ['makkah_mulla', 'alafasy', 'madinah_haram_1'];

const UA =
  'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36';

function log(msg) {
  console.log(msg);
}

function fail(msg) {
  console.error(`::error::${msg}`);
  process.exit(1);
}

// ---------- 1) قراءة المكتبة من ibadah.js ----------
function parseLibrary(source) {
  const start = source.indexOf('const MUEZZIN_LIBRARY = {');
  if (start === -1) fail('لم يُعثر على MUEZZIN_LIBRARY في www/ibadah.js');
  const end = source.indexOf('\n  };', start);
  if (end === -1) fail('تعذّر تحديد نهاية MUEZZIN_LIBRARY في www/ibadah.js');
  const block = source.slice(start, end);

  // مرن مع ترتيب الحقول وأسطرها: مفتاح: { label: '...', url: '...', fallbackUrl: '...' }
  const re =
    /^[ \t]{4}([a-z0-9_]+):\s*\{\s*label:\s*'((?:[^'\\]|\\.)*)',\s*url:\s*'([^']+)'(?:,\s*fallbackUrl:\s*'([^']+)')?\s*\}/gm;
  const entries = [];
  let m;
  while ((m = re.exec(block)) !== null) {
    entries.push({ key: m[1], label: m[2], urls: [...new Set([m[3], m[4]].filter(Boolean))] });
  }
  return entries;
}

function parseBundledKeys(source) {
  const start = source.indexOf('const BUNDLED_NATIVE_SOUNDS = [');
  if (start === -1) fail('لم يُعثر على BUNDLED_NATIVE_SOUNDS في www/ibadah.js');
  const end = source.indexOf('];', start);
  return [...source.slice(start, end).matchAll(/'([a-z0-9_]+)'/g)].map((x) => x[1]);
}

// ---------- 2) التحقق من أن الملف صوت حقيقي لا صفحة خطأ ----------
function hasFfprobe() {
  try {
    execFileSync('ffprobe', ['-version'], { stdio: 'ignore' });
    return true;
  } catch (e) {
    return false;
  }
}

function hasFfmpeg() {
  try {
    execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' });
    return true;
  } catch (e) {
    return false;
  }
}

function magicLooksLikeAudio(buf) {
  if (buf.length < 4) return false;
  const head = buf.subarray(0, 4).toString('latin1');
  if (head.startsWith('ID3') || head === 'OggS' || head === 'RIFF' || head === 'fLaC') return true;
  if (buf.subarray(4, 8).toString('latin1') === 'ftyp') return true; // m4a / mp4 audio
  // إطار MPEG مباشر (قد تسبقه بضعة بايتات صفرية)
  const limit = Math.min(buf.length - 1, 4096);
  for (let i = 0; i < limit; i++) {
    if (buf[i] === 0xff && (buf[i + 1] & 0xe0) === 0xe0) return true;
    if (buf[i] !== 0x00) break;
  }
  return false;
}

function probeDurationSeconds(file) {
  try {
    const out = execFileSync(
      'ffprobe',
      ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', file],
      { encoding: 'utf8' }
    ).trim();
    const n = parseFloat(out);
    return Number.isFinite(n) ? n : null;
  } catch (e) {
    return null;
  }
}

function validateAudioFile(file, useProbe) {
  const buf = fs.readFileSync(file);
  if (buf.length < MIN_BYTES) return { ok: false, reason: `حجم صغير (${buf.length} بايت)` };
  if (!magicLooksLikeAudio(buf)) {
    const sniff = buf.subarray(0, 60).toString('utf8').replace(/\s+/g, ' ');
    return { ok: false, reason: `ليس ملفاً صوتياً (يبدأ بـ: ${sniff.slice(0, 40)})` };
  }
  if (useProbe) {
    const dur = probeDurationSeconds(file);
    if (dur === null) {
      // ffprobe لم يقرأ المدة لكن ترويسة الملف صوتية وحجمه معقول: نقبله بدل رفض ملف صالح
      if (buf.length >= 60000) return { ok: true, bytes: buf.length, seconds: null };
      return { ok: false, reason: 'ffprobe لم يتعرف على الصوت' };
    }
    if (dur < MIN_SECONDS) return { ok: false, reason: `مدة قصيرة (${dur.toFixed(1)} ث)` };
    return { ok: true, bytes: buf.length, seconds: Math.round(dur * 10) / 10 };
  }
  return { ok: true, bytes: buf.length, seconds: null };
}

// ---------- 3) التنزيل ----------
function rewriteHost(url) {
  if (!HOST_OVERRIDE) return url;
  return url.replace(/^https?:\/\/audio\.islamweb\.net/i, HOST_OVERRIDE);
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function httpGet(url) {
  const res = await fetch(rewriteHost(url), {
    redirect: 'follow',
    headers: {
      'User-Agent': UA,
      Referer: 'https://audio.islamweb.net/audio/',
      Accept: 'audio/mpeg,audio/*;q=0.9,*/*;q=0.8',
      'Accept-Language': 'ar,en;q=0.8'
    },
    signal: AbortSignal.timeout(TIMEOUT_MS)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
}

async function downloadToFile(url, dest) {
  const res = await httpGet(url);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
  return buf.length;
}

// إن أعاد الرابط صفحة HTML بدل الصوت: نبحث داخل صفحة المحتوى عن رابط .mp3 مباشر لنفس المقطع
async function discoverMp3FromContentPage(url) {
  const m = url.match(/audioid=(\d+)/);
  if (!m) return [];
  const pageUrl = `https://audio.islamweb.net/audio/index.php?page=FullContent&audioid=${m[1]}`;
  try {
    const res = await httpGet(pageUrl);
    const html = await res.text();
    const found = [];
    for (const x of html.matchAll(/(?:https?:)?\/\/[^"'\s<>()\\]+?\.(?:mp3|m4a)(?:\?[^"'\s<>()\\]*)?/gi)) {
      found.push(x[0].startsWith('//') ? `https:${x[0]}` : x[0]);
    }
    for (const x of html.matchAll(/["'(](\/[^"'\s<>()\\]+?\.(?:mp3|m4a))["')]/gi)) {
      found.push(`https://audio.islamweb.net${x[1]}`);
    }
    return [...new Set(found)].slice(0, 8);
  } catch (e) {
    return [];
  }
}

async function fetchValidAudio(urls, destFile, useProbe) {
  const tried = [];
  const tmp = path.join(os.tmpdir(), `mihrab-audio-${process.pid}-${Math.random().toString(36).slice(2)}`);

  const attemptUrl = async (url) => {
    for (let i = 1; i <= ATTEMPTS; i++) {
      try {
        await downloadToFile(url, tmp);
        const v = validateAudioFile(tmp, useProbe);
        if (v.ok) {
          fs.renameSync(tmp, destFile);
          return { ok: true, url, bytes: v.bytes, seconds: v.seconds };
        }
        tried.push(`${url} -> ${v.reason}`);
        return null; // الردّ وصل لكنه ليس صوتاً: إعادة المحاولة لن تغيّر شيئاً
      } catch (e) {
        if (i === ATTEMPTS) tried.push(`${url} -> ${e.message}`);
        else await sleep(1500 * i);
      }
    }
    return null;
  };

  try {
    const direct = [];
    for (const url of urls) {
      direct.push(url);
      if (/^https:\/\/audio\.islamweb\.net\//i.test(url)) direct.push(url.replace(/^https:/i, 'http:'));
    }
    for (const url of [...new Set(direct)]) {
      const hit = await attemptUrl(url);
      if (hit) return hit;
    }
    // الملاذ الأخير: استخراج رابط mp3 المباشر من صفحة المقطع في islamweb
    const discovered = [];
    for (const url of urls) discovered.push(...(await discoverMp3FromContentPage(url)));
    for (const url of [...new Set(discovered)]) {
      const hit = await attemptUrl(url);
      if (hit) return hit;
    }
    return { ok: false, tried };
  } finally {
    try {
      fs.rmSync(tmp, { force: true });
    } catch (e) {
      // تجاهل
    }
  }
}

async function runPool(items, worker, size) {
  const results = new Array(items.length);
  let next = 0;
  const runners = Array.from({ length: Math.min(size, items.length) }, async () => {
    while (true) {
      const i = next++;
      if (i >= items.length) return;
      results[i] = await worker(items[i], i);
    }
  });
  await Promise.all(runners);
  return results;
}

// ---------- 4) صوت التكبير: أول تكبيرتين من أذان حقيقي ----------
function buildTakbeer(sourceFile, destFile, ffmpegAvailable) {
  if (ffmpegAvailable) {
    try {
      execFileSync(
        'ffmpeg',
        [
          '-y', '-v', 'error',
          '-i', sourceFile,
          '-t', String(TAKBEER_SECONDS),
          '-af', `afade=t=out:st=${TAKBEER_SECONDS - 1}:d=1`,
          '-c:a', 'libmp3lame', '-q:a', '3',
          destFile
        ],
        { stdio: 'inherit' }
      );
      if (fs.existsSync(destFile) && fs.statSync(destFile).size > 4000) return 'trimmed';
    } catch (e) {
      log(`ffmpeg لم ينجح في قص التكبير: ${e.message}`);
    }
  }
  // بديل: نسخة كاملة من الأذان؛ التطبيق يوقفها تلقائياً بعد نطق التكبيرتين
  fs.copyFileSync(sourceFile, destFile);
  return 'copied-full';
}

// ---------- التشغيل ----------
async function main() {
  if (!fs.existsSync(SRC)) fail(`الملف غير موجود: ${SRC}`);
  const source = fs.readFileSync(SRC, 'utf8');

  const entries = parseLibrary(source);
  const bundled = parseBundledKeys(source);
  const libKeys = entries.map((e) => e.key);

  if (entries.length === 0) fail('لم تُقرأ أي مؤذنين من MUEZZIN_LIBRARY');
  if (new Set(libKeys).size !== libKeys.length) fail('مفاتيح مكررة في MUEZZIN_LIBRARY');

  // لا يجوز أن يتكرر رابط ملف بين مؤذنين مختلفين (يعني أن اسماً لا يطابق ملفه)
  const urlOwner = new Map();
  entries.forEach((e) => {
    const u = e.urls[0];
    if (urlOwner.has(u)) fail(`رابط مكرر بين مؤذنين: ${urlOwner.get(u)} و ${e.key} -> ${u}`);
    urlOwner.set(u, e.key);
  });

  // مصدر ممنوع: ملفاته تنتهي بإعلان صوتي باسم الموقع
  const banned = entries.filter((e) => e.urls.some((u) => /islamcan\.com/i.test(u))).map((e) => e.key);
  if (banned.length) fail(`روابط من مصدر يحوي إعلانات صوتية في MUEZZIN_LIBRARY: [${banned}]`);

  // الأصوات الأساسية يجب أن تكون خمسة بالضبط وكلها موجودة في المكتبة
  if (new Set(bundled).size !== bundled.length) fail('مفاتيح مكررة في BUNDLED_NATIVE_SOUNDS');
  if (bundled.length !== EXPECTED_BUNDLED) {
    fail(`BUNDLED_NATIVE_SOUNDS يجب أن يحوي ${EXPECTED_BUNDLED} أصوات أساسية بالضبط وفيه ${bundled.length}: [${bundled}]`);
  }
  const bundledMissingInLib = bundled.filter((k) => !libKeys.includes(k));
  if (bundledMissingInLib.length) {
    fail(`أصوات أساسية غير موجودة في MUEZZIN_LIBRARY: [${bundledMissingInLib}]`);
  }
  // لا نُنزّل إلا الأصوات الأساسية؛ البقية يحمّلها المستخدم من التطبيق
  const toDownload = entries.filter((e) => bundled.includes(e.key));
  log(`المكتبة: ${libKeys.length} مؤذناً | أساسي مدمج: ${toDownload.length} (${bundled.join(', ')}) | الباقي (${libKeys.length - toDownload.length}) يحمّله المستخدم من التطبيق ✔`);

  const useProbe = hasFfprobe();
  const ffmpegAvailable = hasFfmpeg();
  log(`ffprobe: ${useProbe ? 'متوفر' : 'غير متوفر (تحقق بالبايتات فقط)'} | ffmpeg: ${ffmpegAvailable ? 'متوفر' : 'غير متوفر'}`);

  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const results = await runPool(
    toDownload,
    async (entry) => {
      const dest = path.join(OUT_DIR, `${entry.key}.mp3`);
      const r = await fetchValidAudio(entry.urls, dest, useProbe);
      if (r.ok) {
        log(`OK    ${entry.key}  <-  ${r.url}  (${r.bytes} بايت${r.seconds ? `، ${r.seconds} ث` : ''})`);
      } else {
        log(`FAIL  ${entry.key}  (${entry.label})`);
        r.tried.forEach((t) => log(`        - ${t}`));
      }
      return { key: entry.key, label: entry.label, ...r };
    },
    CONCURRENCY
  );

  const okKeys = results.filter((r) => r.ok).map((r) => r.key);
  const failedKeys = results.filter((r) => !r.ok).map((r) => r.key);

  // صوت التكبير
  let takbeer = { ok: false };
  const takbeerCandidates = [...TAKBEER_SOURCES, ...okKeys.filter((k) => !TAKBEER_SOURCES.includes(k))];
  for (const k of takbeerCandidates) {
    if (!okKeys.includes(k)) continue;
    const mode = buildTakbeer(path.join(OUT_DIR, `${k}.mp3`), path.join(OUT_DIR, 'takbeer.mp3'), ffmpegAvailable);
    takbeer = { ok: true, from: k, mode };
    log(`OK    takbeer.mp3  <-  ${k}  (${mode})`);
    break;
  }
  if (!takbeer.ok) log('FAIL  takbeer.mp3  (لا يوجد أي ملف أذان نزل بنجاح ليُقصّ منه التكبير)');

  // الرابط المباشر (https فقط) الذي نجح فعلاً لكل مؤذن: يستعمله التطبيق احتياطاً مضموناً لنفس المؤذن إن تعذّر الملف المحلي
  const remote = {};
  results
    .filter((r) => r.ok && typeof r.url === 'string' && /^https:\/\//i.test(r.url))
    .forEach((r) => {
      remote[r.key] = r.url;
    });

  // تدقيق نهائي حرفاً بحرف: كل مفتاح في BUNDLED_NATIVE_SOUNDS يجب أن يملك www/audio/{المفتاح}.mp3 فعلياً، والتكبير takbeer.mp3
  const missingOnDisk = bundled.filter((k) => !fs.existsSync(path.join(OUT_DIR, `${k}.mp3`)));
  const takbeerOnDisk = fs.existsSync(path.join(OUT_DIR, 'takbeer.mp3'));
  const okButMissing = okKeys.filter((k) => missingOnDisk.includes(k));
  if (okButMissing.length) fail(`ملفات مسجّلة كناجحة لكنها غير موجودة في www/audio: [${okButMissing}]`);
  if (takbeer.ok && !takbeerOnDisk) fail('takbeer.mp3 مسجّل كناجح لكنه غير موجود في www/audio');
  log(`تدقيق الأسماء على القرص: ${bundled.length - missingOnDisk.length}/${bundled.length} ملف مطابق لمفاتيح ibadah.js + takbeer.mp3 ${takbeerOnDisk ? 'موجود' : 'غير موجود'}`);

  fs.writeFileSync(
    path.join(OUT_DIR, 'manifest.json'),
    JSON.stringify(
      { version: 2, generatedAt: new Date().toISOString(), adhan: okKeys, takbeer: takbeer.ok, takbeerFrom: takbeer.from || null, remote },
      null,
      2
    )
  );

  const totalBytes = results.filter((r) => r.ok).reduce((s, r) => s + r.bytes, 0);
  fs.writeFileSync(
    REPORT,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        expected: toDownload.length,
        libraryTotal: entries.length,
        downloaded: okKeys.length,
        failed: failedKeys,
        takbeer,
        totalBytes,
        files: results.map((r) => ({
          key: r.key,
          label: r.label,
          ok: r.ok,
          url: r.url || null,
          bytes: r.bytes || null,
          seconds: r.seconds || null,
          errors: r.tried || null
        }))
      },
      null,
      2
    )
  );

  const summary = [
    '### الأصوات الأساسية المحلية (www/audio)',
    `- نجح: ${okKeys.length} / ${toDownload.length} صوتاً أساسياً — الحجم الكلي ${(totalBytes / 1048576).toFixed(1)} ميغابايت`,
    `- فشل: ${failedKeys.length ? failedKeys.join(', ') : 'لا شيء'}`,
    `- صوت التكبير: ${takbeer.ok ? `نجح (من ${takbeer.from}، ${takbeer.mode})` : 'فشل'}`
  ].join('\n');
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${summary}\n`);
  log(summary);

  if ((failedKeys.length || !takbeer.ok) && !ALLOW_MISSING) {
    fail(
      `تعذّر تنزيل ${failedKeys.length} صوتاً أساسياً${takbeer.ok ? '' : ' وصوت التكبير'}: [${failedKeys}]. ` +
        'أوقفتُ البناء كي لا يصدر تطبيق يعطي أخطاء شبكة. شغّل Workflow يدوياً مع allow_missing_audio=true لتجاوز ذلك.'
    );
  }
  if (failedKeys.length || !takbeer.ok) {
    console.log('::warning::بعض ملفات الصوت ناقصة وسيعود التطبيق للرابط البعيد لها (allow_missing_audio=true).');
  }
}

main().catch((e) => fail(`خطأ غير متوقع: ${e && e.stack ? e.stack : e}`));
