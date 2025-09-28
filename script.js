
// Navigasi Halaman
function showPage(id){
  let pages = ["registrasi","kodepos","dropdown"];
  for(let i=0;i<pages.length;i++){
    document.getElementById(pages[i]).style.display="none";
  }
  document.getElementById(id).style.display="block";
}

// Form Registrasi
let namaList = ["Andi","Ani","Budi","Citra","Dewi","Eko"];

function showSuggestions(val){
  let box=document.getElementById("suggestions");
  box.innerHTML="";
  if(val==""){ return; }
  for(let i=0;i<namaList.length;i++){
    if(namaList[i].toLowerCase().includes(val.toLowerCase())){
      let div=document.createElement("div");
      div.innerText=namaList[i];
      div.onclick=function(){
        document.getElementById("nama").value=namaList[i];
        box.innerHTML="";
      }
      box.appendChild(div);
    }
  }
}

// Data Kode Pos
let dataKodePos = {
  "Jawa Barat": {
    "Bandung": {
      "Coblong": "40134",
      "Cicendo": "40174",
      "Antapani": "40291",
      "Arcamanik": "40294"
    },
    "Bekasi": {
      "Bekasi Timur": "17111",
      "Bekasi Barat": "17134",
      "Bekasi Selatan": "17144"
    },
    "Depok": {
      "Beji": "16421",
      "Cimanggis": "16451",
      "Sawangan": "16511"
    }
  },
  "DKI Jakarta": {
    "Jakarta Selatan": {
      "Kebayoran Baru": "12120",
      "Pasar Minggu": "12520",
      "Setiabudi": "12910"
    },
    "Jakarta Barat": {
      "Grogol Petamburan": "11450",
      "Palmerah": "11480"
    },
    "Jakarta Timur": {
      "Cakung": "13910",
      "Matraman": "13110"
    }
  },
  "Jawa Tengah": {
    "Semarang": {
      "Tembalang": "50275",
      "Pedurungan": "50192",
      "Candisari": "50614"
    },
    "Surakarta": {
      "Banjarsari": "57131",
      "Jebres": "57126"
    },
    "Magelang": {
      "Magelang Tengah": "56122",
      "Magelang Utara": "56115"
    }
  },
  "Jawa Timur": {
    "Surabaya": {
      "Wonokromo": "60243",
      "Tegalsari": "60262",
      "Rungkut": "60293"
    },
    "Malang": {
      "Klojen": "65111",
      "Lowokwaru": "65141",
      "Blimbing": "65126"
    },
    "Sidoarjo": {
      "Candi": "61271",
      "Taman": "61257"
    }
  },
  "Sumatera Utara": {
    "Medan": {
      "Medan Kota": "20212",
      "Medan Tuntungan": "20135",
      "Medan Helvetia": "20124"
    },
    "Binjai": {
      "Binjai Timur": "20731",
      "Binjai Utara": "20741"
    }
  }
};

function loadProvinsi() {
  let provinsiSelect = document.getElementById("provinsi");
  provinsiSelect.innerHTML = "<option value=''>--Pilih Provinsi--</option>";
  for (let prov in dataKodePos) {
    let opt = document.createElement("option");
    opt.value = prov;
    opt.textContent = prov;
    provinsiSelect.appendChild(opt);
  }
}
window.onload = loadProvinsi;


function loadKabupaten(){
  let prov=document.getElementById("provinsi").value;
  let kab=document.getElementById("kabupaten");
  kab.innerHTML="<option value=''>-- Pilih Kabupaten/Kota --</option>";
  document.getElementById("kecamatan").innerHTML="<option>-- Pilih Kecamatan --</option>";
  document.getElementById("hasil").innerHTML="";
  if(prov && dataKodePos[prov]){
    let keys=Object.keys(dataKodePos[prov]);
    for(let i=0;i<keys.length;i++){
      kab.innerHTML+="<option>"+keys[i]+"</option>";
    }
  }
}

function loadKecamatan(){
  let prov=document.getElementById("provinsi").value;
  let kab=document.getElementById("kabupaten").value;
  let kec=document.getElementById("kecamatan");
  kec.innerHTML="<option value=''>-- Pilih Kecamatan --</option>";
  document.getElementById("hasil").innerHTML="";
  if(prov && kab && dataKodePos[prov][kab]){
    let keys=Object.keys(dataKodePos[prov][kab]);
    for(let i=0;i<keys.length;i++){
      kec.innerHTML+="<option>"+keys[i]+"</option>";
    }
  }
}

function showKodePos(){
  let prov=document.getElementById("provinsi").value;
  let kab=document.getElementById("kabupaten").value;
  let kec=document.getElementById("kecamatan").value;
  let hasil=document.getElementById("hasil");
  hasil.innerHTML="";
  if(prov && kab && kec){
    let kode=dataKodePos[prov][kab][kec];
    hasil.innerHTML="<p>Kode Pos: <b>"+kode+"</b><br>"+kec+", "+kab+", "+prov+"</p>";
  }
}

// Dropdown Dinamis
let dataSub={
  "Buah":["Apel","Jeruk","Mangga"],
  "Hewan":["Kucing","Anjing","Burung"]
};

function loadSubKategori(){
  let kat=document.getElementById("kategori").value;
  let sub=document.getElementById("subkategori");
  sub.innerHTML="<option value=''>-- Pilih --</option>";
  if(kat && dataSub[kat]){
    for(let i=0;i<dataSub[kat].length;i++){
      sub.innerHTML+="<option>"+dataSub[kat][i]+"</option>";
    }
  }
}

