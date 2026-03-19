function Button() {
  const handleClick2 = (e) => {
    e.target.textContent = "OUCH";
  };

  return <button onDoubleClick={(e) => handleClick2(e)}>Click me</button>;
}

export default Button;
