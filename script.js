async function callAPI() {

const response = await fetch("https://wxp9y7yllj.execute-api.us-east-1.amazonaws.com/")

const data = await response.text()

alert(data)

}
