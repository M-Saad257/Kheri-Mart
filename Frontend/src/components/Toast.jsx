import { ToastContainer } from "react-toastify";
// import 

const Toast = () => {
  return (
    <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        theme="colored"
        pauseOnHover={false}
    />
  )
}

export default Toast
