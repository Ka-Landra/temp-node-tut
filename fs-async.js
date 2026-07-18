const {readFile, writeFile, read} = require('fs');

readFile('./content/first.txt', 'utf8', (err, result) => {

    if(err){
        console.log(err);
        return;
    }

    const firstText = result;

    readFile('./content/second.txt', 'utf8', (err, result) => {

        if(err){
        console.log(err);
        return;
    }

    const secondText = result;

    writeFile(
        './content/result-async.txt', 
        `Here is the result: ${firstText}, ${secondText}`,
        {flag: 'a'},
        (err, result) => {

            if(err){
                console.log(err);
                return;
            }

            console.log("done with this task");
        });
    });
});
console.log("starting the next task");