function InfoCard({ icon, title, text }) {
  return (
    <div className="info-card">
      {icon && <img src={icon} alt={title} />}
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

export default InfoCard;