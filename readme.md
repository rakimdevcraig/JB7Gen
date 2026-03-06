# Project Name

## Setup

Install dependencies:

```bash
npm install
```

Create a `.env` file in the root of the project with your replicate api token:

```text
REPLICATE_API_TOKEN=your_token_here
```

You can get your API token from [replicate.com](https://replicate.com/account/api-tokens)

## Before Running

In `index.js`, update the `prompt` field with what you want to generate. You must include `jb7`(to refer to jaylen brown) in your prompt for the model to work correctly:

```js
const input = {
  prompt: "jb7 your prompt here",
};
```

## To Run:

```bash
node index.js
```
