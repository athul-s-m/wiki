import { fetchSummary, isValidArgument } from "./src/wikipedia.js";

const WIKIPEDIA_API = `https://en.wikipedia.org/api/rest_v1/page/summary/`;

const main = async (args) => {
  if (isValidArgument(args)) {
    console.log("Sorry wrong format!!!");
    console.log("Example: wiki javascript_engineer");
    return;
  }

  const title = args.at(0);
  const summary = await fetchSummary(title, WIKIPEDIA_API);
  console.log(summary);
};

main(Deno.args);
