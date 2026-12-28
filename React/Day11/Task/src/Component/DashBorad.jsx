import { useEffect, useState } from "react";

const DashBoard = () => {
const [showing, setShowing] = useState({});
const getDatas = () => {

const getDatas = JSON.parse(localStorage.getItem("isActive"));
setShowing(getDatas);
};

useEffect(() => {
getDatas();
}, []);

return ( <>
<div>
<h2>{showing.userName}</h2>
<p>{showing.userEmail}</p>
</div>
</>
  );
};

export default DashBoard;
