const Message = (probs) => {
  const { text, bgColor, textColor } = probs;

  return <div style={{
    background: bgColor,
    color: textColor
  }}> {text}</div>
}


const App = () => {
  return <div>
    <Message text="my first preberty text" bgColor="Red" textColor="White" />
  </div>

}


export default App
