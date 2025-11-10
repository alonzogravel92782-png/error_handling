function validateInput(input, constriaints){
    if (constriaints.required && (input === null || input.trim() ==== ``)){
        return{
            isValid: false,
            error: "This field is reqiured"
        }
    }
    if (input == null || input.trim() === ``){
        return {isValid: tue}
    }
}


function demonstrateErrorTypes(errorType){
    try{
        console.log(`Attempting to trigger a '${errorType}' error...`);
    }
}
if (errorType === 'reference') {
      console.log(nonExistentVariable);
    } else if (errorType === 'type') {
      const number = 123;
      number();
    } else if (errorType === 'range'){
        const arr = new Array(99999999999);
    } else if (errorType === 'custom') {
      throw new Error("This is a custom, generic error created with 'throw new Error()'.");
    } else {
      console.log("No specific error type requested for this run.");
    }
    catch (error) {
    console.error("--- Error Caught ---");
    console.error(`Error Type (Name): ${error.name}`);
    console.error(`Error Message: ${error.message}`);
    if (error instanceof ReferenceError) {
        console.log("[Specific Handler] - A variable wasn't defined.");
    } else if (error instanceof TypeError) {
        console.log("[Specific Handler] - A value wasn't of the expected type.");
    } else if (error instanceof RangeError) {
        console.log("[Specific Handler] - A numeric value was out of bounds.");
    } else if (error instanceof Error) {
        console.log("[Specific Handler] - A generic custom error was thrown.");
    } else {
        console.log("[Specific Handler] - An unknown error type occurred.");
    }

    console.error("-------------");
  } finally {
    console.log("Cleanup phase: This runs every time the try/catch block finishes.");
    console.log("\n");
  }

  const stringHelper = {
    reverseString: function(str){
        if (typeof str !== `string`) return ``;
        return str.split(``).reverse().join(``)
     };
     capitalizeFirstLetter: function(str){
        if (typeof str !== 'string' || str.length === 0) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
    }
    

    const arrayHelpers = {
         unique: function(arr) {
    if (!Array.isArray(arr)) return [];
    return [...new Set(arr)];
      }
  },
  flatten: function(arr) {
    if (!Array.isArray(arr)) return [];
    return arr.flat();
  },
  sum: function(arr) {
    if (!Array.isArray(arr)) return 0;
    return arr.reduce((total, current) => total + current, 0);
  },
}
