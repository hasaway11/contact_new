import { useEffect, useState } from 'react'
import LoadingSpinner from "../component/LoadingSpinner";
import { Alert } from 'react-bootstrap';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import api from '../util/api';

function ContactUpdate() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const no = searchParams.get('no');

  const [contact, setContact] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setLoading] = useState(false);

  useEffect(()=>{
    setLoading(true);
    api.get(`/${no}`).then(res=>{
      const {name, address, tel, photo} = res.data;
      setContact({name, address, tel});
      setPreview(photo);
      setLoading(false);
    }).catch(err=>{
      setError("오류가 발생했습니다");
      setLoading(false);
    })
  }, []);

  const handleProfile=(e)=>{
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload=(event)=>{
      setPreview(event.target.result);
    }
    reader.readAsDataURL(file);
    setPhoto(file);
  }

  const handleChange=(e)=>{
    const {name, value} = e.target;
    setContact(prev=>({...prev, [name]:value}));
  }

  const updateContact=()=>{
    if(!contact.name || !contact.address || !contact.tel) {
      alert('이름, 연락처, 주소는 필수입력입니다');
      return;
    }
    const params = {name:contact.name, address:contact.address, tel:contact.tel};
    api.put(`/${no}`, new URLSearchParams(params)).then(res=>{
      if(photo) {
        const formData = new FormData();
        formData.append('photo', photo);
        console.log(`/${no}/photo`);
        api.post(`/${no}/photo`, formData).then((res)=>navigate(`/read?no=${no}`)).catch(err=>console.log(err));
      } else
        navigate(`/read?no=${no}`);
    }).catch(err=>console.log(err));
  };

  if(no===null) return <Navigate to="/" />
  if(!contact) return;
  if(isLoading) return <LoadingSpinner />
  if(error) return <Alert variant="danger">{error}</Alert>

  return (
   <div>
      {preview && <img src={preview} style={{ height: '200px', objectFit: 'cover' }} alt="미리보기" />}
      <div className="mb-3 mt-3">
        <label className="form-label">프로필 사진:</label>
        <input type="file" className="form-control" name="profile" onChange={handleProfile} />
      </div>
      <div className="mb-3 mt-3">
        <label className="form-label">이름:</label>
        <input className="form-control" name="name" onChange={handleChange} value={contact.name} />
      </div>
      <div className="mb-3 mt-3">
        <label className="form-label">주소:</label>
        <input className="form-control" name="address" onChange={handleChange} value={contact.address} />
      </div>
      <div className="mb-3 mt-3">
        <label className="form-label">연락처:</label>
        <input className="form-control" name="tel" onChange={handleChange} value={contact.tel} />
      </div>
      <button className='btn btn-primary' onClick={updateContact}>변경</button>
    </div>
  )
}

export default ContactUpdate