import rafiki from '../../assets/Icons/rafiki.svg'
import './NotFound.css'
function NotFound() {
  return (
    <div className="not-found-container">
      <img src={rafiki} alt="تصویر صفحه پیدا نشد" />
      <h1>صفحه مورد نظر پیدا نشد!</h1>
    </div>
  )
}
export default NotFound
