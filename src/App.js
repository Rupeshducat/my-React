
import './App.css';
import Navbar from './Component/Navbar';
import TextForm from './Component/TextForm';

function App() {
  return (
    <>
  
<Navbar title="TextUtlits2" about="about text"/>

<div className='container'>
<TextForm Heading="Enter Text"/>
</div>
    </>
  );
}

export default App;
