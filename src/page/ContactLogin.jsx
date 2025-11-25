import useAuthStore from '../store/useAuthStore';

function ContactLogin() {
  const {setLogin} = useAuthStore();
  return (
    <div>
      <h1>로그인이 필요합니다</h1>
      <button className="btn btn-primary" onClick={setLogin}>로그인</button>
    </div>
  )
}

export default ContactLogin