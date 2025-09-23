const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
const urlRgex = /\bhttps?:\/\/[^\s"']+/g;
const phoneRegex = /\b(?:\(\d{3}\)\s?|\d{3}[-.]?)\d{3}[-.]?\d{4}\b/g;
const CreditcardRegex = /\b(?:\d[ -]*?){13,16}\b/g;
const htmlRegex = /<([a-z]+)([^<]+)*(?:>(.*)<\/\1>|\s+\/>)/g;
const hashtagRegex = /#[A-Za-z0-9_]+/g;

// our function will compare our regex patterns to this sample text and output those that match the pattern we provided
const sampleText = `
Contact us at support@example.com or sales.team@company.co.uk.  
Visit https://www.example.com or http://sub.example.org/page for details.  
Call (123) 456-7890 or 123-456-7890 today!  
Use card 123-567-901-345(not required) or 4111111111111111 for payment.  
Stay updated with #NewLaunch and #RegexRocks, my#space!.  

<p>Welcome to <a href="https://test.com">our site</a></p>
<img src="logo.png" alt="Logo" />'
`;
 

function getMatches (regex, text) {
    const arr = [];
    for (const match of text.matchAll(regex)) {
        arr.push(match[0]);                     
    }
    return arr;
};
//this function collects all the matches and pushes them into an array

// this outputs the match that were found into an array
console.log(getMatches(emailRegex, sampleText));
console.log(getMatches(urlRgex, sampleText));
console.log(getMatches(phoneRegex, sampleText));
console.log(getMatches(CreditcardRegex, sampleText));
console.log(getMatches(htmlRegex, sampleText));
console.log(getMatches(hashtagRegex, sampleText));
