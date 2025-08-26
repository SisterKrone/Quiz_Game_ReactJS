import './index.css'
import Quiz from './components/quiz'



function App() {


  return (
    <>
      {/* Elementos flutuantes de quiz */}
      <div className="quiz-symbol">❓</div>
      <div className="quiz-symbol">❓</div>
      <div className='app-container'>
        <h1>Quiz do Luís</h1>
        <Quiz />
      </div>
    </>
  )
}

export default App
