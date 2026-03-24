# useFetch Custom Hook Project

## Overview

In this project, I created a custom React hook called useFetch to simplify API data fetching. Instead of writing fetch logic inside every component, I moved it into a reusable hook.

The hook takes a URL as input and returns data, loading, and error states. I used useState to manage state and useEffect to call the API when the component loads.

I decided to keep the implementation simple and easy to understand instead of adding too many features. Basic error handling is included to handle cases where the API fails.

Then I created a ProductList component which uses the useFetch hook to fetch and display product data from an API. I limited the number of items shown to keep the UI clean.

Overall, this approach makes the code more reusable and avoids repeating the same fetch logic in multiple components.
