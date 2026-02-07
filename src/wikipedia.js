export const isValidArgument = (args) => args.length !== 1;
const isOkResponse = (response) => response.ok;
const fetchResponse = async (title, wikiApi) => await fetch(wikiApi + title);

export const fetchSummary = async (title, wikiApi) => {
  const response = await fetchResponse(title, wikiApi);

  if (!isOkResponse(response)) {
    const errorMessage = "Unable to find result!!!";
    return errorMessage;
  }

  const responseJson = await response.json();
  return responseJson.extract;
};
