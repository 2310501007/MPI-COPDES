/* =====================================================================
   MPI COPDES — Penerima pengumpulan Hasil Praktik (Google Apps Script)
   Menyimpan PDF peserta langsung ke folder Google Drive + mencatat rekap.

   CARA PASANG (sekali saja, pakai akun Google pemilik folder):
   1. Buka https://script.google.com  >  Proyek baru.
   2. Hapus isi Code.gs bawaan, tempel SELURUH isi file ini, lalu Simpan.
   3. Klik Deploy > New deployment > ikon gerigi > Web app.
        Execute as      : Me
        Who has access  : Anyone
      Klik Deploy, lalu izinkan akses (Authorize access > pilih akun >
      Advanced > Go to ... (unsafe) > Allow).
   4. Salin "Web app URL" (berakhiran /exec) ke js/data.js > submitUrl.
   5. Uji: buka URL /exec itu di browser, harus muncul {"ok":true,...}.

   Jika kode ini diubah, lakukan Deploy > Manage deployments > Edit >
   Version: New version > Deploy (URL tetap sama).
   ===================================================================== */

var FOLDER_ID = '1t0PSSPDKxn5Xc1PBvEZKglXchyoOYNTL';   // folder Drive tujuan
var REKAP_NAME = 'Rekap Pengumpulan Praktik COPDES';    // spreadsheet rekap (dibuat otomatis di folder yang sama)
var MAX_MB = 15;

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var d = JSON.parse(e.postData.contents);
    if (!d.pdf || String(d.pdf).indexOf('data:application/pdf;base64,') !== 0) {
      return out({ ok: false, error: 'Berkas bukan PDF' });
    }
    var bytes = Utilities.base64Decode(d.pdf.split(',')[1]);
    if (bytes.length > MAX_MB * 1024 * 1024) return out({ ok: false, error: 'Berkas terlalu besar' });

    var folder = DriveApp.getFolderById(FOLDER_ID);
    var name = String(d.namaFile || ('praktik-' + Date.now() + '.pdf')).replace(/[\\\/:*?"<>|]/g, '-');
    var file = folder.createFile(Utilities.newBlob(bytes, 'application/pdf', name));

    rekap(folder).appendRow([
      new Date(), d.kode || '', d.nama || '', d.email || '', d.brief || '',
      d.headline || '', d.body || '', d.cta || '', d.swacek || '', file.getUrl()
    ]);
    return out({ ok: true, url: file.getUrl() });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Jalankan SEKALI dari editor (pilih "cekIzin" lalu Run) untuk memberi izin Drive & Sheets.
// Jika berhasil, log menampilkan nama folder dan spreadsheet rekap dibuat di folder tsb.
function cekIzin() {
  var folder = DriveApp.getFolderById(FOLDER_ID);
  var sheet = rekap(folder);
  Logger.log('OK. Folder: ' + folder.getName() + ' | Rekap: ' + sheet.getParent().getUrl());
}

// Buka URL /exec di browser untuk mengecek web app sudah aktif.
function doGet() {
  var f = DriveApp.getFolderById(FOLDER_ID);
  return out({ ok: true, folder: f.getName(), pesan: 'Web app pengumpulan aktif.' });
}

function rekap(folder) {
  var it = folder.getFilesByName(REKAP_NAME);
  var ss;
  if (it.hasNext()) {
    ss = SpreadsheetApp.open(it.next());
  } else {
    ss = SpreadsheetApp.create(REKAP_NAME);
    DriveApp.getFileById(ss.getId()).moveTo(folder);
    ss.getSheets()[0].appendRow(['Waktu', 'Kode', 'Nama', 'Email', 'Brief', 'Headline', 'Body copy', 'CTA', 'Swa-cek', 'File PDF']);
    ss.getSheets()[0].setFrozenRows(1);
  }
  return ss.getSheets()[0];
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
