import axios from "axios";

export const fetchExternalTestMessage = async () => {
  const response = await axios.get("https://api.github.com/zen");

  return {
    source: "github",
    message: response.data
  };
};
