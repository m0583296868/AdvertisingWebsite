import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import { useState } from "react"
import Axios from "axios"
import InitialColor from '../InitialColor';
import { useNavigate, Link } from "react-router-dom"
const AddProd = () => {

    const [name, setName] = useState("")
    const [img, setImg] = useState("")
    const [cost, setCost] = useState(0)
    const [long, setLong] = useState("")
    const [describe, setDescribe] = useState("")
    const [audience, setAudience] = useState("")
    const [serving, setServing] = useState("")

    const navigate = useNavigate()
    const top100Films = [
        { label: '-לגובה-חביבה-שניידר-פידבק' },
        { label: '-אנדנדינו-05-2023.psd-ללא-פרטים-scaled' },
        { label: 'השירה-הזאת-מלכי-לנציצקי-פידבק-1' },
        { label: 'חדש-2-e1583055666965-150x150' },
        { label: 'Inkedמודעה-למעישה-3-1-הינדה-גוטפרב-scaled' },
        { label: 'הנשמה-על-הבמה' },
        { label: 'צעיף-של-כוכבים' },
        { label: 'תחת-התפות-שיווק-פידבק-scaled' },
        { label: 'שירת-הנשמה-אסתי-ויספיש-ושירה-ולדמן' },
        { label: 'שעת-סיפור-פידבק-1' },
        { label: '-פלוס-scaled' },
        { label: 'גולדרש-בלי-סלנטו' },
        { label: 'דבורה-וינברג-פידבק' },
        { label: 'דרך-חדשה-רחל-רוזנבלט-פידבק-scaled' },
        { label: 'חדש-אילה-יונה' },
        { label: 'פידבקתמר-וכסלר_סדנאות-קיץ-1-scaled' },
        { label: 'סלנטו-2' },
        { label: 'מציאות-הפוכה-scaled-1' },
        { label: 'לכי-תביני-רחלי-כהן-15-1-212x300' },
        { label: 'שייניד-זילברשלק-פוקוס-2-212x300' },
        { label: 'קליקרים-חרבות-ברזל-פידבק-scaled' },
        { label: 'עציץ-התקוה-פידבק-1' },
        { label: 'נעמי-כהן' },
        { label: 'אפרת מודעה' },
        { label: '-אלולית-מלכי-לנציצקי-1' },
        { label: 'פלי בי פלי' },
        { label: 'אפרת מודעה' },
        { label: 'חמודדד' }]

    const top100Films1 = [
        { label: "נשים" },
        { label: "בנות" },
        { label: "נערות" },
        { label: "נשים ובנות" },
        { label: "נשים, בנות ונערות" },
        { label: "נשים ונערות" },
        { label: "ילדות" },
        { label: "לגיל הרך" },
        { label: "כנסי נשים" },
        { label: "כנסי התעוררות" },
        { label: "גיבוש צוות" },
        { label: "פעילות חברתית" },
        { label: "בתי ספר" },
        { label: "סמינר" },
        { label: "משפחה" },
        { label: "אחר" },]
    if (!JSON.parse(localStorage.getItem("userToken")))
        return (<>{alert("...אופס, התחברי ואז")}<Link to="/" style={{ color: 'black' }}>חזרה</Link></>)

    const submitForm = async (e) => {
        e.preventDefault()
        try {
            const { data } = await Axios.post("http://localhost:6868/api/product", { name, cost, img, long, audience, describe, serving }, { headers: { Authorization: `Bearer ${JSON.parse(localStorage.getItem("userToken"))}` } })
            alert("נוסף בהצלחה")
            navigate("/product")
        }
        catch (e) { alert(e) }
    }

    return (
        <>
            <InitialColor />
            <h3 style={{ color: 'rgb(41, 98, 114)' }}>הוספת פרסום</h3>

            <form onSubmit={submitForm} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                <Box
                    component="form"
                    sx={{
                        '& > :not(style)': { m: 1, width: '25ch' },
                    }}
                    noValidate
                    autoComplete="off"
                >
                    <TextField id="standard-basic" label="שם התוכנית/ההפקה" variant="standard" onChange={(e) => setName(e.target.value)} required={true} /><br />
                    <TextField id="standard-basic" label="מחיר" variant="standard" onChange={(e) => setCost(e.target.value)} required={true} /><br />
                    <TextField id="standard-basic" label="שם המגישה" variant="standard" onChange={(e) => setServing(e.target.value)} required={true} /><br />
                    <TextField id="standard-basic" label="אורך" variant="standard" onChange={(e) => setLong(e.target.value)} /><br />
                    <Autocomplete
                        id="size-small-standard"
                        size="small"
                        freeSolo={true}
                        options={top100Films1}
                        getOptionLabel={(option) => option.label}
                        onChange={(event, newValue) => {
                            setAudience(newValue.label);
                        }}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                variant="standard"
                                label="קהל יעד"
                            />
                        )}
                    />
                    <TextField
                        id="standard-multiline-static"
                        label="תיאור"
                        multiline
                        rows={7}
                        variant="standard"
                        onChange={(e) => setDescribe(e.target.value)} />
                    <Autocomplete
                        id="size-small-standard"
                        size="small"
                        options={top100Films}
                        getOptionLabel={(option) => option.label}
                        onChange={(event, newValue) => {
                            setImg(newValue ? newValue.label : "");
                        }}
                        freeSolo={true}
                        onInputChange={(e) => setImg(e.target.value)}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                variant="standard"
                                label="תמונה"
                            />
                        )}
                    />

                </Box>

                <br />
                <img src={`http://localhost:6868/img/${img}.webp`} alt="הגדירי תמונה" /> <br />

                <Button type="submit" disabled={name === "" || cost === 0} style={{ background: "rgb(249, 86, 68)", padding: '10px', marginBottom: '1%' }} variant="contained" endIcon={<SendIcon />}>
                    הוספה
                </Button>
            </form>
        </>
    )

}
export default AddProd