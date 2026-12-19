export const Button = ({ onClick }) => {
  const handleClick = () => {
    console.log(onClick);
  };

  return (
    <>
      <button onClick={handleClick}>Натисни</button>
    </>
  );
};
