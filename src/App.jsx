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
  const [bismillah, setBismillah] = useState("بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ");
  const [showTranslation, setShowTranslation] = useState(true);
  const [translations, setTranslations] = useState({});
  const [selectedLang, setSelectedLang] = useState('indonesia');
  const [loadingAyat, setLoadingAyat] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(()=>{
    axios.get("https://equran.id/api/v2/surat")
      .then((response) => {
        console.log(response.data.data);
        setListSurat(response.data.data);
      })
  }, []);

  const bukaSurat = (data) => {
    setTranslations({});
    setSelectedLang('indonesia');
    setToggleView('ayat');

    axios.get(`https://equran.id/api/v2/surat/${data.nomor}`)
      .then(response => {
        console.log(response.data.data.ayat[0]);
        setNomorSurat(data.nomor);
        setNamaSurat(data.nama);
        setNamaLatinSurat(data.namaLatin);
        setListAyat(response.data.data.ayat);
      })
  }

  const kembali = () => {
    setToggleView('surat');
    setListAyat([]);
    setTranslations({});
    setSelectedLang('indonesia');
  }

  const playAudio = (audio) => {
    let audioAyat = new Audio();
    audioAyat.pause();
    audioAyat.src = audio['05'];
    audioAyat.play();
  }

  // const playAudio = (audio) => {
  //   let audioAyat = new Audio();
  //   audioAyat.pause();
  //   audioAyat.src = audio['05'];
  //   audioAyat.play();
  // }
  // const playAudio = (audio) => {
  //   let audioAyat = new Audio();
  //   audioAyat.pause();
  //   audioAyat.src = audio['05'];
  //   audioAyat.play();
  // }
  // const playAudio = (audio) => {
  //   let audioAyat = new Audio();
  //   audioAyat.pause();
  //   audioAyat.src = audio['05'];
  //   audioAyat.play();
  // }
  // const playAudio = (audio) => {
  //   let audioAyat = new Audio();
  //   audioAyat.pause();
  //   audioAyat.src = audio['05'];
  //   audioAyat.play();
  // }


  const translateAyat = async (ayat, targetLang) => {
    if (targetLang === 'indonesia') return;

    const key = `${ayat.nomorAyat}-${targetLang}`;
    if (translations[key]) return;

    setLoadingAyat(key);

    const langMap = {
      inggris: 'en',
      jepang: 'ja',
      korea: 'ko'
    };

    try {
      const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(ayat.teksIndonesia)}&langpair=id|${langMap[targetLang]}`
      );

      const data = await response.json();
      const result = data.responseData.translatedText;

      setTranslations(prev => ({ ...prev, [key]: result }));

    } catch(err) {
      console.error("Error translate:", err);
    } finally {
      setLoadingAyat(null);
    }
  };

  const getTeksAyat = (ayat) => {
    if (selectedLang === 'indonesia') return ayat.teksIndonesia;
    const key = `${ayat.nomorAyat}-${selectedLang}`;
    return translations[key] || ayat.teksIndonesia;
  };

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
    return (
      <div>
        <div className='sticky-top bg-dark row py-3'>
          <div className='col col-2'>
            <button onClick={kembali} className='btn btn-warning m-3'>Kembali</button>
          </div>
          <div className="col col-8 d-flex justify-content-center align-items-center flex-column">
            <div style={{fontFamily: 'arab', fontSize: 30, color: 'white'}}>{namaSurat}</div>
            <div style={{fontSize: 15, color: 'white'}}>{namaLatinSurat}</div>
          </div>
          <div className='col col-2 d-flex justify-content-center align-items-center gap-2'>
            <div className='form-check form-switch d-flex flex-column align-items-center gap-1'>
              <input
                className='form-check-input'
                type='checkbox'
                role='switch'
                id='toggleTranslation'
                checked={showTranslation}
                onChange={() => setShowTranslation(!showTranslation)}
              />
              <label className='form-check-label text-white' htmlFor='toggleTranslation'>
                {showTranslation ? 'ON' : 'OFF'}
              </label>
            </div>
            {showTranslation && (
              <div className="dropdown">
                <button
                  className="btn btn-warning btn-sm dropdown-toggle"
                  type="button"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  {selectedLang === 'indonesia' ? '🇮🇩 ID'
                    : selectedLang === 'inggris' ? '🇬🇧 EN'
                    : selectedLang === 'jepang' ? '🇯🇵 JP'
                    : '🇰🇷 KR'}
                </button>
                <ul className={`dropdown-menu ${dropdownOpen ? 'show' : ''}`}>
                  <li>
                    <button className="dropdown-item" onClick={() => { setSelectedLang('indonesia'); setDropdownOpen(false); }}>
                      🇮🇩 Bahasa Indonesia
                    </button>
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={() => {
                      setSelectedLang('inggris');
                      setDropdownOpen(false);
                      listAyat.forEach(ayat => translateAyat(ayat, 'inggris'));
                    }}>
                      🇬🇧 Bahasa Inggris
                    </button>
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={() => {
                      setSelectedLang('jepang');
                      setDropdownOpen(false);
                      listAyat.forEach(ayat => translateAyat(ayat, 'jepang'));
                    }}>
                      🇯🇵 Bahasa Jepang
                    </button>
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={() => {
                      setSelectedLang('korea');
                      setDropdownOpen(false);
                      listAyat.forEach(ayat => translateAyat(ayat, 'korea'));
                    }}>
                      🇰🇷 Bahasa Korea
                    </button>
                  </li>
                </ul>
              </div>
            )}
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
                    <div style={{fontSize: 50}}>{ayat.teksArab}</div>
                  </div>
                  {showTranslation && (
                    <div style={{fontSize: 20}}>
                      {loadingAyat === `${ayat.nomorAyat}-${selectedLang}`
                        ? <span className="text-muted fst-italic">Menerjemahkan...</span>
                        : getTeksAyat(ayat)
                      }
                    </div>
                  )}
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