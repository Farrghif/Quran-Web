function CardSurat(props){
  const {key, data, bukaSurat} = props;
  
  return(
    <div key={key} className='col-md-3 col-sm-12'>
      <div className='card m-3 cardSurat' onClick={() => bukaSurat(data)}>
        <div className="card-body row">
            <div className="col-2">
                <div className="d-flex justify-content-center align-items-center" style={{width: 20, height: 20, backgroundColor: 'lightgrey', padding: 20, borderRadius: 50, fontWeight: "bold"}}>{data.nomor}</div>
            </div>
            <div className="col-7">
                <div className='subtitle' style={{fontSize: 20, fontWeight: "bold"}}>{data.namaLatin}</div>
                <div className='subtitle'>{data.arti}</div>
            </div>
            <div className="col-3 text-end">
                <div style={{fontFamily: 'arab', fontSize: 20}}>{data.nama}</div>
                <div>{data.jumlahAyat} Ayat</div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default CardSurat;