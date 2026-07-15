
import './App.css'

/**
 * For Adding style inJSX, we will apply 3 CSS methode
 * 1. add with className by outside css page
 */

function App() {
 return(
  <>
    <Developer></Developer>
  </>
 )

}


function Developer(){
    return(
      <div className='person'>
        <h4 className='person'>name: </h4>
        <p className='person'>tech:</p>
      </div>
    )
}

export default App
