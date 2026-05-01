export const component = {
    "/App.js": `import './App.scss'
import 'primeflex/primeflex.css'
import Aliya from "./aliya";
import Syg from "./syg";
//lia tu nama file di tab atas? coba import aldo kong tambah spaya aliya ❤️ aldo
//jangan lupa huruf besar kecil itu berpengaruh yaaa

export default function App() {
  return (
    <div>
      <Aliya />
      <Syg />
      _____
      <p>
        {/* nga boleh mo pangge ulang ulang tu komponen kapapun nga perlu*/}
        <Syg /> <Syg /> <Syg /> <Syg />
      </p>
    </div>
  );
}
        `,
    "/aliya.js": `const Aliya = () => {
    return(
        <span>Aliya</span>
    )
}
export default Aliya
        `,
    "/aldo.js": `const Aldo = () => {
    return(
        <span>Aldo</span>
    )
}
export default Aldo
        `,
    "/syg.js": `const Syg = () => {
    return(
        <span> ❤️ </span>
    )
}
export default Syg
        `,
    "/App.scss": `div{
    width: 100%;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;

    span{
        font-weight: bold;
        font-size: 2rem;
    }
}
        `,
}

export const passProps = {
    "/App.js": `import 'primeflex/primeflex.css'
import './App.scss'
import Hitung from "./hitung";

export default function App() {
  return (
    <div>
        {/* Coba pass props angka2 spaya dia hitung angka1+angka2 */}
        {/* Nga boleh pass props warnaHasil for ubah dp font p warna */}
        <Hitung angka1={5} warnaHasil="green"/>
    </div>
  );
}
        `,

    "/hitung.js": `const Hitung = (props) => {
    return(
        <span>
        {props.angka1} + {props.angka2||0} = 
        <span style={{color: props.warnaHasil}}> {props.angka1+(props.angka2||0)}</span>
        </span>
    )
}
export default Hitung
        `,
    "/App.scss": `div{
    width: 100%;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;

    span{
        font-weight: bold;
        font-size: 4rem;
    }
}
        `,
}

export const useProps = {
    "/App.js": `import 'primeflex/primeflex.css'
import './App.scss'
import Hitung from "./hitung";

export default function App() {
  return (
    <div>
        {/* Klik file hitung.js di atas, coba beking angka1+angka2-angka3 */}
        <Hitung angka1={5} angka2={9} angka3={7} warnaHasil="green"/>
    </div>
  );
}
        `,

    "/hitung.js": `const Hitung = (props) => { //jgn lupa pangge props dulu, spaya komponen hitung tau dia ada props
    const angka1 = props.angka1  //simpang angka1 yg trg terima dari App.js ka variabel angka1,
    const angka2 = props.angka2  //spaya nnti so nd perlu pangge props.angka1, cm perlu pangge angka1

    return(
        <span>
            {angka1} + {angka2} = 
            <span style={{color: props.warnaHasil}}> {angka1 + angka2} </span>
        </span>
    )
}
export default Hitung
        `,
    "/App.scss": `div{
    width: 100%;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;

    span{
        font-weight: bold;
        font-size: 4rem;
    }
}
        `,
}

export const usestate = {
    "/App.js": `import 'primeflex/primeflex.css'
import "primereact/resources/themes/lara-light-blue/theme.css";
import './App.scss'
import { useState } from 'react'
import { Button } from 'primereact/button'

export default function App() {
  const [cinta, setCinta] = useState('banget')
  return (
    <div>
        <span>Aliya sayang Aldo nd?</span>
        {/* coba pangge cinta di dalam span di bawah ini */}
        <span></span>
        <Button label="Banget Banget!" onClick={() => setCinta('Banget Banget!')} />
        {/* coba beking kalo klik btn di bawah ini, dia mo ganti cinta p isi jadi "To The Moon and Back" */}
        <Button label="To The 🚀🌕!" />
    </div>
  );
}
        `,
    "/App.scss": `div{
    width: 100%;
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 1rem;

    span{
        color: black;
        font-weight: bold;
        font-size: 1rem;
    }
}
        `,
}

export const usesyntax = {
    "/App.js": `import 'primeflex/primeflex.css'
import "primereact/resources/themes/lara-light-blue/theme.css";
import './App.scss'
import { useState } from 'react'
import { Button } from 'primereact/button'

export default function App() { //ini fungsi App
  const [nama, setNama] = useState('Aldo')

  //samua coding JSX di dalam return dibawah itu 1 grup, jadi kalo ada yang pangge fungsi App, dia mo kase samua isi di dalam return
  return (
    <div>
        {/* Karna variabel nama itu JavaScript (logic), jadi kalo mo pangge musti switch dari JSX ka JS dulu pake  */}
        <span>{nama}</span>

        {/* 
            onClick={console.log('Halo')} mo lgsg print Halo ka console tanpa di klik
            onClick={() => console.log('Halo')} nnti klik baru print Halo di console
            jadi ceritanya ' () => ' butuh aksi dari user baru dia mo jalan
            kalo dp coding lebih dari 1 baris, dp penulisan jadi:
            () => { *dp coding di dalam sini* }
        */}

        <Button label="Halo" onClick={console.log('Halo')}/>
        {/* coba beking nnti klik baru muncul tulisan 'Halo Sayangku!' */}
        <Button label="Hai sayang" />
    </div>
  );
}
        `,
    "/App.scss": `div{
    width: 100%;
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 1rem;

    span{
        color: black;
        font-weight: bold;
        font-size: 1rem;
    }
}
        `,
}

export const rtn = {
    "/App.js": `import 'primeflex/primeflex.css'
import "primereact/resources/themes/lara-light-blue/theme.css";
import './App.scss'
import { useState } from 'react'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'

export default function App() {
  const [angka, setAngka] = useState(1)
  const [angka1, setAngka1] = useState(0)
  const [angka2, setAngka2] = useState(0)

  const tambah = () => {
    setAngka(angka+1)
  }

  const hitung = () => {
    //coba return jadi penjumlahan! ubah angka 1 dg angka 2 jadi number
    //Number(angka1)+Number(angka2)
    return angka1+angka2
    //btw setelah return, dp fungsi nd akan lanjut eksekusi coding di dalam fungsi ini,
    //ceritanya dia so kase apa yg nga minta, jadi dia so nd lanjut kerja 
  }

  const hitungIni = (a, b) => {
    return a+b
  }

  return (
    <div>
        <div className="border-1 border-gray-300 p-2">
            <span>Ini suruh fungsi tambah for tambah 1</span>
            <span>{angka}</span>
            <Button label="Tambah 1" onClick={() => tambah()} />
        </div>
        <div className="border-1 border-gray-300 p-2">
            <span>Ini minta fungsi hitung for hitung akang kong blg pa trg dp hasil brp</span>
            <div className="flex flex-row m-0">
                <InputText value={angka1} onChange={(e) => setAngka1(e.target.value)}/>
                <InputText value={angka2} onChange={(e) => setAngka2(e.target.value)}/>
            </div>
            {/* hitung() kase hasil jadi gabung angka1 dg 2 karna inputtext simpang value sebagai string */}
            <span>{hitung()}</span>
        </div>
        <div className="border-1 border-gray-300 p-2">
            <span>Karna fungsi yg trg pangge itu termasuk komponen (komponen lokal, jadi nd perlu import)</span>
            <span>Jadi trg boleh mo pass props pa dia</span>
            <span>{hitungIni(5, 9)}</span>
        </div>
    </div>
  );
}
        `,
    "/App.scss": `div{
    width: 100%;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: .5rem;

    >div{
        display: flex;
        flex-direction: column;
        height: auto;
        margin: 2rem 0;
        .p-inputtext{
            width: 5rem;
        }
    }

    span{
        color: black;
        font-weight: bold;
        font-size: 1rem;
    }
}
        `,
}

export const fungsi = {
    "/App.js": `import 'primeflex/primeflex.css'
import "primereact/resources/themes/lara-light-blue/theme.css";
import './App.scss'
import { useState } from 'react'
import { Button } from 'primereact/button'

export default function App() {
  function printHalo(){
    //karna dp coding lebe dari 1 baris, jadi pake () spaya return tau musti kase ini samua
    //jang lupa pake <></> for se satu drg, ato kalo perlu div pake div saja, mr karna nd perlu div jadi pake elemen kosong
    return (
    <>
        <span>Halo Aldoku sayang</span>
        {printHaloKa3()}
        {/* lia? ini blm deklarasi, nnti deklarasi di bawah, mr tso pangge, karna pake function bkg const */}
    </>
    )
  }

  const printHaloLagi = () => {
    return <span>Halo lagi Aldoku sayang</span>
  }

  function printHaloKa3(){
    return <span>Halo Lagi dan Lagi Aldoku sayang</span>
  }

  return (
    <div>
        {/* btw kalo fungsi musti pangge pake (), kalo cm state pangge dp nama variabel je */}
        {printHalo()}
        {printHaloLagi()}
    </div>
  );
}
        `,
    "/App.scss": `div{
    width: 100%;
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 1rem;

    span{
        color: black;
        font-weight: bold;
        font-size: 1rem;
    }
}
        `,
}

export const kondisi = {
    "/App.js": `import 'primeflex/primeflex.css'
import "primereact/resources/themes/lara-light-blue/theme.css";
import './App.scss'
import { useState } from 'react'
import { Button } from 'primereact/button'

export default function App() {
  const [jawaban, setJawaban] = useState('')

  const handleClick = (e) => {
    /*   penggunaan if else boleh cm pake:
    if(e.target.id==="sayang"){ setJawaban('Sayang') }
    Dp versi ternary jadi: 
    e.target.id==="sayang" && setJawaban('Sayang')

    Boleh pake:
    if(e.target.id==="sayang"){ setJawaban('Sayang') }    kalo memenuhi kondisi pake ini
    else { setJawaban('Nntau') }                          kalo nd brrti pake ini
    versi ternary:
    e.target.id==="sayang" ? setJawaban('Sayang') : setJawaban('Nntau')

    Boleh le pake:
    if(e.target.id==="sayang"){ setJawaban('Sayang') }        kalo memenuhi kondisi pake ini
    else if(e.target.id==="pecimi"){ setJawaban('Pecimiii') } kalo nd, coba cek ini, kalo terpenuhi, pake ini
    kalo nd le, ya brrti nda pake apa apa h3h3 🫣
    versi ternary nd bisa, karna ternary musti ada default action/value kalo kondisi nd terpenuhi,
    kcuali kalo cm 1 kondisi rupa pake &&

    Boleh lagi pake:
    if(e.target.id==="sayang"){ setJawaban('Sayang') } kalo memenuhi kondisi pake ini
    else if(e.target.id==="pecimi"){ setJawaban('Pecimiii') } kalo md, coba cek ini, kalo terpenuhi, pake ini
    else { setJawaban('Nntau') } kalo nd brrti pake ini
    versi ternary:
    e.target.id==="sayang" ? setJawaban('Sayang')
    : e.target.id==="pecimi" ? setJawaban('Pecimiii')
    : setJawaban('Nntau')
    */


    if(e.target.id==="sayang"){
        setJawaban('Sayang')
    }
    else if(e.target.id==="punggung"){
        setJawaban('Punggung Tegang')
    }
    else if(e.target.id==="pecimi"){
        setJawaban('Pecimi')
    }
    else{
        setJawaban('Kumaha sia maneh')
    }
  }

  //coba beking handleClick versi ternary kong ganti 4 btn di bawah for pake yg ternary version

  return (
    <div>
        <span className="text-2xl">Apakah arti punten?</span>
        <img src="https://awsimages.detik.net.id/community/media/visual/2024/05/09/meme-kocak-kucing.jpeg?w=650&q=90" />
        <span>{jawaban}</span>
        <div className="flex-row">
            <Button id="sayang" label="Sayang" onClick={(e) => handleClick(e)}/>
            <Button id="punggung" label="Punggung Tegang" onClick={(e) => handleClick(e)}/>
            <Button id="pecimi" label="Pecimiii" onClick={(e) => handleClick(e)}/>
            <Button id="nntau" label="Nntau" onClick={(e) => handleClick(e)}/>
        </div>
    </div>
  );
}
        `,
    "/App.scss": `div{
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    padding-top: 2rem;

    span{
        color: black;
        font-weight: bold;
        font-size: 1rem;
    }
    .p-button-label{
        pointer-events: none;
    }
}
        `,
}

export const pembandingCode = {
    "/App.js": `import 'primeflex/primeflex.css'
import "primereact/resources/themes/lara-light-blue/theme.css";
import './App.scss'
import { useState } from 'react'
import { Button } from 'primereact/button'

export default function App() {
  let kucingTempe="https://image.idntimes.com/post/20250314/img-20250314-180841-a43030d99cecab64b6cadbf3e9f366d5.jpg"
  let kucingNimbang="https://cdn0-production-images-kly.akamaized.net/7bzMmfYPllHEg3oepuarn7i_pNQ=/1280x720/smart/filters:quality(75):strip_icc()/kly-media-production/medias/4902044/original/068577600_1721980955-hghgjhj.jpg"
  let citler="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLKQWf9dacC6XsoWyeP4WW5jYIK3d30270LQ&s"
  let sosok="https://cdn.britannica.com/58/129958-050-C0EF01A4/Adolf-Hitler-1933.jpg"
  let kucingDanAnjing="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9IkEQGcjELfqsYe6KbQv_ACixvorMQnCHOA&s"
  let kucingKucingan="https://instagram.fmdc3-1.fna.fbcdn.net/v/t51.82787-15/626059374_17899392594377222_7124107950216745801_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=102&ig_cache_key=MzgyMjMxODU2NDQ2MDk2NDE1Mw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwODB4MTA4MC5zZHIuQzMifQ%3D%3D&_nc_ohc=UrzJppXg5K8Q7kNvwHLj_sa&_nc_oc=AdqVRJfYoOWlSOCf-b0OCj1oQh0WPKqJK19wqTuk5etBsn4d3RMfU-sl1GCOgYGV5Is&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmdc3-1.fna&_nc_gid=PVX2I-4KB1u7ATTQyu55pg&_nc_ss=7a22e&oh=00_Af5HPb55NzhyDl5m3MBhgAXY1zJodVD5QUpb16vjxbqdsA&oe=69FA7DD7"
  
  const cekFoto1 = () => {
    const kucing=true    //ada kucing
    const anjing=true    //ada anjing
    //dia bakal bilang betul kalo ada satu/lebih/samua ada
    return kucing || anjing ? 'Benar' : 'Salah'
  }

  const cekFoto2 = () => {
    const kucing=true    //ada kucing
    const anjing=false   //nda ada anjing
    //dia bakal bilang betul kalo samua ada
    return kucing && anjing ? 'Benar' : 'Salah'
  }

  return (
    <div>
        <div className="border-1 border-gray-300 p-1">
            <img className="w-6" src={kucingTempe} />
            <span>Apakah Tempe goreng = Tempe goreng tepung ?</span>
            <span className="-mt-2">{'tempe goreng' === 'tempe goreng tepung' ? 'Benar' : 'Salah'}</span>
            <span>Apakah Tempe goreng ≠ Tempe goreng tepung ?</span>
            <span className="-mt-2">{'tempe goreng' !== 'tempe goreng tepung' ? 'Benar' : 'Salah'}</span>
        </div>
        <div className="border-1 border-gray-300 p-1">
            <img className="w-6" src={kucingNimbang} />
            <span>apakah 5.1 lebih gendut dari 9.1?</span>
            <span className="-mt-2">{5.1>9.1 ? 'Ya, Kucing putih Gendoot' : 'Tidak, Kicik kasiang'}</span>
            <span>apakah 5.1 lebih kicik dari 9.1?</span>
            <span className="-mt-2">{5.1<9.1 ? 'Ya, Kucing putih Gendoot' : 'Tidak, Kicik kasiang'}</span>
        </div>
        <div className="border-1 border-gray-300 p-1">
            <span>Kutuklah sosok dibawah ini menjadi kucing!</span>
            <img className="w-6" src={sosok} />
        </div>
        <div className="border-1 border-gray-300 p-1">
            <img className="w-6" src={kucingDanAnjing} />
            <span>Apakah foto ini ada kucing ?</span>
            <span className="-mt-2">{cekFoto1()}</span>
        </div>
        <div className="border-1 border-gray-300 p-1">
            <img className="w-6" src={kucingKucingan} />
            <span>Apakah foto ini ada anjing ?</span>
            <span className="-mt-2">{cekFoto2()}</span>
        </div>
    </div>
  );
}
        `,
    "/App.scss": `div{
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    padding-top: 2rem;

    span{
        color: black;
        font-weight: bold;
        font-size: 1rem;
    }
    .p-button-label{
        pointer-events: none;
    }
}
        `,
}

export const jenisDataCode = {
    "/App.js": `import 'primeflex/primeflex.css'
import "primereact/resources/themes/lara-light-blue/theme.css";
import './App.scss'
import { useState } from 'react'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'

export default function App() {
  //objek p isi biasanya data dari 1 objek, misalnya data diri Aliya
  const [iniObjek, setIniObjek] = useState({
    nama: 'Aliya',
    umur: 26,
    makes: 'coklat dan gorengan',
    mikes: 'kopi susu',
    favorite: 'Aldo'
  })
  
  //array boleh cm isi kumpulan data raw rupa 'apel', 'rambutan', 'pisang'
  //boleh le isi kumpulan objek, di bawah kt isi pake kumpulan objek
  const [iniArray, setIniArray] = useState([
    {
        nama: 'Aliya',
        umur: 26,
        makes: 'coklat dan gorengan',
        mikes: 'kopi susu',
        favorite: 'Aldo',
    },
    {
        nama: 'Aldo',
        umur: 26,
        makes: 'yang nd manis skali, terong santan, ikang alus sous, sayor paku',
        mikes: 'kopi yg nd manis skali, mr nmau kalo itu itu terus',
        favorite: 'sapa do nga p favorite dang Aldokun?',
    }
  ])
  //jadi di dalam iniArray, ada 2 objek, for akses objek pertama, dp cara pangge iniArray[0]
  //kalo pangge iniArray[1], otomatis yg 'kaluar' Aldo, h3h3

  const [iniString, setIniString] = useState('ya, cm teks biasa')
  const [iniNumber, setIniNumber] = useState(59)
  const [iniBool, setIniBool] = useState(false) //Bool itu kependekan dari Boolean ee, bkg silit

  return (
    <div>
        <div className="border-1 border-gray-300 p-2">
            Cara pake objek:
            <span>Nama: {iniObjek.nama}</span>
            <span>Umur: {iniObjek.umur}</span>
            <span>Favorite: {iniObjek.favorite}</span>
        </div>
        <div className="border-1 border-gray-300 p-2">
            Cara pake array:
            <span>Nama: {iniArray[1].nama}</span>
            <span>Umur: {iniArray[1].umur}</span>
            <span>Favorite: {iniArray[1].favorite}</span>
        </div>
        <div className="border-1 border-gray-300 p-2">
            Cara pake string, number, dg bool sama:
            <span>String: {iniString}</span>
            <span>Number: {iniNumber}</span>
            <span>Bool: {iniBool}</span>
            <span className="font-normal">Bool nd muncul karna biasanya cm ja pake for memastikan ada ato nda</span>
            <span className="font-normal">Kalo pake ternary, dia pastikan bool true ato false:</span>
            <span>{iniBool ? 'Dp isi True' : 'Dp isi False'}</span>
        </div>
    </div>
  );
}
        `,
    "/App.scss": `div{
    width: 100%;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: .5rem;

    >div{
        display: flex;
        flex-direction: column;
        height: auto;
        margin: 2rem 0;
        .p-inputtext{
            width: 5rem;
        }
    }

    span{
        color: black;
        font-weight: bold;
        font-size: 1rem;
    }
}
        `,
}