import './Card.css'

function Card({ id, firstName, lastName, imageUrl, onClick }) {
  return (
    <div className="card-container" onClick={onClick}>
      <div className="card-image-wrapper">
        <img src={imageUrl} alt={`${firstName} ${lastName}`} className="card-image" />
      </div>
      <div className="card-info">
        <p className="card-name">{firstName} {lastName}</p>
        <p className="card-id">#{id}</p>
      </div>
    </div>
  )
}

export default Card

