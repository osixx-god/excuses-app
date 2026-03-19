function ProfilePicture() {
  const imgUrl = "./src/assets/anime avatar.webp";
  const handleclick = (e) => e.target.style.display = "none";
  return <img onClick={(e) => handleclick(e)} src={imgUrl} alt="" />;
}

export default ProfilePicture;
