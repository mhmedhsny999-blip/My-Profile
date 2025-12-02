import { useState } from "react";
import "./App.css";

export default function App() {
  const [image, setImage] = useState("https://z-p3-scontent.faly7-1.fna.fbcdn.net/v/t39.30808-6/466015245_1229383471512348_8819548041948135051_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEpwznK4Ce_BCr45cDzkx_Sl1Xo8UYtwsOXVejxRi3CwyRf1zlkvNt5ssEKvmL5Jhxr362q-o_ykLtK3uTO5XyV&_nc_ohc=utjcFr9GC_wQ7kNvwGIcLG1&_nc_oc=AdlsPh0r0gjVvQmFnTx_55pfUoGxdb-wRaWHnQ8xrEra_6Q5OQabjvpBPrQant15FzQ&_nc_zt=23&_nc_ht=z-p3-scontent.faly7-1.fna&_nc_gid=SdjVBGMLkB3IIRo9tQhiWQ&oh=00_Aflwvkwd7_N2_Vl8hb9oyhGQSlmkTiOqFMOTeYP903IkkQ&oe=69353578");
  const [phone, setPhone] = useState("0123456789");
  const [address, setAddress] = useState("New Alamein, Egypt");

  const changeImage = () => {
    const newImage = prompt("Enter new image URL:");
    if (newImage) setImage(newImage);
  };

  const changePhone = () => {
    const newPhone = prompt("Enter new phone number:");
    if (newPhone) setPhone(newPhone);
  };

  const changeAddress = () => {
    const newAddress = prompt("Enter new address:");
    if (newAddress) setAddress(newAddress);
  };

  return (
    <div className="container">
      <div className="profile-card">
        <h1>Student Profile</h1>

        <img src={image} alt="student" className="profile-img" />

        <p className="name">Mohamed</p>
        <p>📞 {phone}</p>
        <p>📍 {address}</p>

        <button onClick={changeImage}>Change Image</button>
        <button onClick={changePhone}>Change Phone</button>
        <button onClick={changeAddress}>Change Address</button>
      </div>
    </div>
  );
}
