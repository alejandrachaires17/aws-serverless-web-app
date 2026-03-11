async function callAPI() {

const response = await fetch("YOUR_API_URL")

const data = await response.text()

alert(data)

}
