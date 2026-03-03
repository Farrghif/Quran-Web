import axios from 'axios';
import { useEffect, useState } from 'react';
import './App.css';
import CardSurat from './CardSurat';

function App(){
  const [listSurat, setListSurat] = useState([]);
  const [toggleView, setToggleView] = useState('surat');
  const [listAyat, setListAyat] = useState([]);
  const [nomorSurat, setNomorSurat] = useState();
  const [namaSurat, setNamaSurat] = useState();
  const [namaLatinSurat, setNamaLatinSurat] = useState();
  const [bismillah, setBismillah] = useState("بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ");

  useEffect(()=>{
    // setToggleView('ayat');

    // axios.get(`https://equran.id/api/v2/surat/1`)
    //   .then(response => {
    //     // console.log(response.data.data.ayat);
    //     setNomorSurat(1);
    //     setListAyat(response.data.data.ayat);
    //   })

    axios.get("https://equran.id/api/v2/surat")
      .then((response) => {
        console.log(response.data.data);
        setListSurat(response.data.data);
      })
  }, []);

  const bukaSurat = (data) => {
    setToggleView('ayat');

    axios.get(`https://equran.id/api/v2/surat/${data.nomor}`)
      .then(response => {
        // console.log(response.data.data.ayat);
        setNomorSurat(data.nomor);
        setNamaSurat(data.nama);
        setNamaLatinSurat(data.namaLatin);
        setListAyat(response.data.data.ayat);
      })
  }

  const kembali = () => {
    setToggleView('surat');

    setListAyat([]);
  }

  const playAudio = (audio) => {
    let audioAyat = new Audio();
    audioAyat.pause();
    audioAyat.src = audio['05'];
    audioAyat.play();
  }

  // console.log(listSurat[0] ? listSurat[0].nama : null);
  if(toggleView == 'surat'){
    return (
      <div className='row'>
        {
          listSurat.map((surat, key) => {
            return(
              <CardSurat data={surat} key={key} bukaSurat={bukaSurat}/>
            )
          })
        }
      </div>
    )
  }
  else {
    console.log(listAyat);
    return (
      <div >
        <div className='sticky-top bg-dark row py-3'>
          <div className='col col-2'>
            <button onClick={kembali} className='btn btn-warning m-3'>Kembali</button>
          </div>
          <div className="col col-8 d-flex justify-content-center align-items-center flex-column">
            <div style={{fontFamily: 'arab', fontSize: 30, color: 'white'}}>{namaSurat}</div>
            <div style={{fontSize: 15, color: 'white'}}>{namaLatinSurat}</div>
          </div>
          <div className='col col-2'>
            
          </div>
        </div>
        {
          nomorSurat != 1 && nomorSurat != 9 ?
          <div className='card'>
            <div className="card-body" dir='rtl'>
              <div style={{fontFamily: 'arab', fontSize: 50}}>{bismillah}</div>
            </div>
          </div> : null
        }
        {
          listAyat.map((ayat, key) => {
            return(
              <div key={key} className='card mb-3'>
               <div className='card-header'>
              {nomorSurat}:{ayat.nomorAyat}
              <button className='btn btn-success' onClick={() => playAudio(ayat.audio)}>Play</button>
               </div>
                <div className="card-body">
                  <div dir='rtl' style={{fontFamily: 'arab'}}>
                    <div style={{fontSize : 50}}>{ayat.teksArab}</div>
                 
                  </div>
                   <div style={{fontSize : 20}}>{ayat.teksIndonesia}</div>
                </div>
              </div>
            )
          })
        }
      </div>
    )
  }
}

export default App;