const Card = ({ children, className }) => {
  return (
    <div className={`card-wrapper ${className}`}>
      {children}
    </div>
  );
};

export const Alert = () => (
  <Card className="alert-box">
    <h3>Alert</h3>
    <p>This is a custom alert using children prop.</p>
  </Card>
);

export const Panel = () => (
  <Card className="panel-box">
    <h3>Settings Panel</h3>
    <p>This panel is also built using the Card wrapper.</p>
  </Card>
);

export default Card;