
import React, { useState } from "react";
import Home from "./components/Home";
import UploadBill from "./components/UploadBill";
import BillItems from "./components/BillItems";
import People from "./components/People";
import SplitResult from "./components/SplitResult";
import "./index.css";


export default function App() {
const [step, setStep] = useState(0);
const [items, setItems] = useState([]);
const [people, setPeople] = useState([]);
const [billText, setBillText] = useState("");
const [uploadedFile, setUploadedFile] = useState(null);


const goToStep = (s) => setStep(s);


return (
<div >
{step === 0 && <Home goToStep={goToStep} />}
{step === 1 && <UploadBill goToStep={goToStep} setItems={setItems} />}

{step === 2 && (
<BillItems
goToStep={goToStep}
items={items}
setItems={setItems}
billText={billText}
setBillText={setBillText}
/>
)}
{step === 3 && (
<People goToStep={goToStep} people={people} setPeople={setPeople} items={items} />
)}
{step === 4 && <SplitResult goToStep={goToStep} people={people} />}
</div>
);
}