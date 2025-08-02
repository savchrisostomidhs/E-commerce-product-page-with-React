import ImageSection from './Components/ImageSection'
import InfoSection from './Components/InfoSection'
import { useEffect, useState } from 'react';
import Header from './Components/Header'
import './App.css'

function App() {
  const [quantity, setQuantity] = useState<number>(0);
  const [finalQuantity, setFinalQuantity] = useState<number>(0);
  const [width, setWidth] = useState<number>(window.innerWidth);

  useEffect(() => {
    window.addEventListener("resize", () => setWidth(innerWidth));

    return window.removeEventListener("resize", () => setWidth(innerWidth));
  }, []);

  return (
    <div className='app'>
      <Header
        finalQuantity={finalQuantity}
        setFinalQuantity={setFinalQuantity}
        width={width}
      />
      <main>
        <ImageSection width={width} />
        <InfoSection
          quantity={quantity}
          setQuantity={setQuantity}
          finalQuantity={finalQuantity}
          setFinalQuantity={setFinalQuantity}
        />
      </main>
      <div className="attribution">
        Challenge by <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">Frontend Mentor</a>.
        Coded by <a href="https://github.com/savchrisostomidhs">savchrisostomidhs</a>.
      </div>
    </div>
  )
}

export default App
