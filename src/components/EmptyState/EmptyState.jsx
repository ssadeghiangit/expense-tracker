import './EmptyState.css'
import dangerCircleIcon from '../../assets/Icons/Danger Circle.svg'

function EmptyState() {
  return (
    <div className="empty-state">
      <img src={dangerCircleIcon} alt="" />
      <p>شما هنوز تراکنشی وارد نکرده‌اید</p>
    </div>
  )
}

export default EmptyState
