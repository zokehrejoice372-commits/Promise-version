// Fetch data from a public API using Promises

const url = "https://restcountries.com/v3.1/name/Nigeria";

fetch(url)
  .then((response) => {
    // Check if the HTTP response was successful
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // Convert the response to JSON
    return response.json();
  })
  .then((data) => {
    // Log the parsed JSON data
    console.log("Country data:");
    console.log(data);
  })
  .catch((error) => {
    // Handle network errors or other errors
    console.error("An error occurred:", error.message);
  });









// Fetch data from a public API using async/await

const url = "https://restcountries.com/v3.1/name/Nigeria";

async function getCountryData() {
  try {
    // Send request to the API
    const response = await fetch(url);

    // Check if the HTTP response was successful
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // Convert response to JSON
    const data = await response.json();

    // Log the parsed JSON data
    console.log("Country data:");
    console.log(data);
  } catch (error) {
    // Handle network errors or other errors
    console.error("An error occurred:", error.message);
  }
}

// Call the function
getCountryData();
