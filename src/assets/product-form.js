document.addEventListener('DOMContentLoaded', function () {
    const productForm = document.querySelector('.form');
    console.log(productForm, "productForm.......");
  
    const optionNameInput = document.querySelector('.textbox-optionNameInput');
    const optionNameInputTextArea = document.querySelector('.textArea-optionNameInput');
    const numberBoxInput = document.querySelector('.textNumber-optionNameInput');
  
    const da = document.getElementById('option-Name-Attribute');
    let optionNameAttribute;
    if (da) {
      optionNameAttribute = da.getAttribute('name-data');
      console.log('optionNameAttribute:', optionNameAttribute);
    } else {
      console.log('Option input element not found.');
    }
    const textAreaAttribute = document.getElementById('textArea-AttributeName');
    let optionNameTextAreaAttribute;
    if (textAreaAttribute) {
      optionNameTextAreaAttribute = textAreaAttribute.getAttribute('name-data');
      console.log('optionNameTextAreaAttribute:', optionNameTextAreaAttribute);
    } else {
      console.log('Option input element not found.');
    }
  
    const numberBoxAttribute = document.getElementById('numberBox-AttributeName');
    let optionNameNumberBoxAttribute;
    if (numberBoxAttribute) {
      optionNameNumberBoxAttribute = numberBoxAttribute.getAttribute('name-data');
      console.log('optionNameNumberBoxAttribute:', optionNameNumberBoxAttribute);
    } else {
      console.log('Option input element not found.');
    }
  
  
    const checkBoxAttribute = document.getElementById('checkbox-AttributeName');
    let optionNameCheckBoxAttribute;
    if (checkBoxAttribute) {
      optionNameCheckBoxAttribute = checkBoxAttribute.getAttribute('name-data');
      console.log('optionNameCheckBoxAttribute:', optionNameCheckBoxAttribute);
    } else {
      console.log('Option input element not found.');
    }
  
    const dropDownAttribute = document.getElementById('dropDown-AttributeName');
    let optionNameDropDownAttribute;
    if (dropDownAttribute) {
      optionNameDropDownAttribute = dropDownAttribute.getAttribute('name-data');
      console.log('optionNameDropDownAttribute:', optionNameDropDownAttribute);
    } else {
      console.log('Option input element not found.');
    }
  
    const radioAttribute = document.getElementById('radio-AttributeName');
    let optionNameRadioAttribute;
    if (radioAttribute) {
      optionNameRadioAttribute = radioAttribute.getAttribute('name-data');
      console.log('optionNameRadioAttribute:', optionNameRadioAttribute);
    } else {
      console.log('Option input element not found.');
    }
  
    const buttonTypeAttribute = document.getElementById('buttonType-AttributeName');
    let optionNameButtonTypeAttribute;
    if (buttonTypeAttribute) {
      optionNameButtonTypeAttribute = buttonTypeAttribute.getAttribute('name-data');
      console.log('optionNameButtonTypeAttribute:', optionNameButtonTypeAttribute);
    } else {
      console.log('Option input element not found.');
    }
  
    const imageSwatchesAttribute = document.getElementById('image-AttributeName');
    let optionNameImageSwatchesAttribute;
    if (imageSwatchesAttribute) {
      optionNameImageSwatchesAttribute = imageSwatchesAttribute.getAttribute('name-data');
      console.log('optionNameImageSwatchesAttribute:', optionNameImageSwatchesAttribute);
    } else {
      console.log('Option input element not found.');
    }
  
  
    const colorSwatchesAttribute = document.getElementById('color-AttributeName');
    let optionNameColorSwatchesAttribute;
    if (colorSwatchesAttribute) {
      optionNameColorSwatchesAttribute = colorSwatchesAttribute.getAttribute('name-data');
      console.log('optionNameColorSwatchesAttribute:', optionNameColorSwatchesAttribute);
    } else {
      console.log('Option input element not found.');
    }
  
    let customPropertyInput;
    let textAreaInputBox;
    let NumberBoxInputs;
  
    if (optionNameInput) {
      optionNameInput.addEventListener('input', function (e) {
  
        customPropertyInput = document.createElement('input');
        customPropertyInput.type = 'hidden';
        // customPropertyInput.name = 'properties[text-box-1]';
        customPropertyInput.name = 'properties[' + optionNameAttribute + ']';
        customPropertyInput.value = e.target.value;
        customPropertyInput.placeholder = 'Enter your message';
      });
    }
    if (optionNameInputTextArea) {
      optionNameInputTextArea.addEventListener('input', function (e) {
  
        textAreaInputBox = document.createElement('input');
        textAreaInputBox.type = 'hidden';
        // textAreaInputBox.name = 'properties[Text-area-1]';
        textAreaInputBox.name = 'properties[' + optionNameTextAreaAttribute + ']';
        textAreaInputBox.value = e.target.value;
        textAreaInputBox.placeholder = 'Enter your message';
      });
    }
    if (numberBoxInput) {
      numberBoxInput.addEventListener('input', function (e) {
        NumberBoxInputs = document.createElement('input');
        NumberBoxInputs.type = 'hidden';
        // NumberBoxInputs.name = 'properties[number-box-1]';
        NumberBoxInputs.name = 'properties[' + optionNameNumberBoxAttribute + ']';
        NumberBoxInputs.value = e.target.value;
        console.log(' number  box:', NumberBoxInputs.value);
        NumberBoxInputs.placeholder = 'Enter your number';
      });
    }
    const checkBoxVariants = document.querySelectorAll('.checkbox-optionNameInput');
    let checkBoxProperties;
    if (checkBoxVariants.length > 0) { // Check if there are any checkboxes
      checkBoxVariants.forEach(checkBox => {
        checkBox.addEventListener('change', function (e) {
          // Get checked values from all checkboxes
  
          const checkedValues = Array.from(checkBoxVariants).filter(input => input.checked).map(input => input.value);
          console.log('Checked values:', checkedValues);
          checkBoxProperties = document.createElement('input');
          checkBoxProperties.type = 'hidden';
          // checkBoxProperties.name = 'properties[checkBox-size]';
          checkBoxProperties.name = 'properties[' + optionNameCheckBoxAttribute + ']';
          checkBoxProperties.value = checkedValues
        });
      });
    }
    var selectElement = document.querySelector('.dropdown-input-preview');
    let dropDownProperties;
    if (selectElement) {
      // Add event listener for 'change' event
      selectElement.addEventListener('change', function () {
        var selectedValue = selectElement.value;
        console.log('Selected value:', selectedValue);
        dropDownProperties = document.createElement('input');
        dropDownProperties.type = 'hidden';
        // dropDownProperties.name = 'properties[dropDown-size]';
        dropDownProperties.name = 'properties[' + optionNameDropDownAttribute + ']';
        dropDownProperties.value = selectedValue
      });
    }
  
    const radioVariants = document.querySelectorAll('.radio-optionNameInput');
    let radioProperties;
    if (radioVariants.length > 0) { // Check if there are any checkboxes
      radioVariants.forEach(checkBox => {
        checkBox.addEventListener('change', function (e) {
          // Get checked values from all checkboxes
  
          const checkedValues = Array.from(radioVariants).filter(input => input.checked).map(input => input.value);
          console.log('Checked values:', checkedValues);
          radioProperties = document.createElement('input');
          radioProperties.type = 'hidden';
          // radioProperties.name = 'properties[radio-size]';
          radioProperties.name = 'properties[' + optionNameRadioAttribute + ']';
          radioProperties.value = checkedValues
        });
      });
    }
    const buttonTypeVariants = document.querySelectorAll('.button-type-Label');
    let selectedButtonTypes = [];
    let buttonTypeProperties;
  
    if (buttonTypeVariants.length > 0) {
      buttonTypeVariants.forEach(label => {
        label.addEventListener('click', function (e) {
          const selectedValue = e.currentTarget.innerText;
          const index = selectedButtonTypes.indexOf(selectedValue);
  
          if (index === -1) {
            // If the value is not already selected, add it to the list
            selectedButtonTypes.push(selectedValue);
            e.currentTarget.classList.add('button-type-active'); // Optionally add active class
          } else {
            selectedButtonTypes.splice(index, 1);
            e.currentTarget.classList.remove('button-type-active'); // Optionally remove active class
          }
  
          // Update the hidden input with the selected values
          buttonTypeProperties = document.querySelector('input[name="properties[' + optionNameButtonTypeAttribute + ']"]');
          if (!buttonTypeProperties) {
            buttonTypeProperties = document.createElement('input');
            buttonTypeProperties.type = 'hidden';
            // buttonTypeProperties.name = 'properties[button-type-size]';
            buttonTypeProperties.name = 'properties[' + optionNameButtonTypeAttribute + ']';
            document.body.appendChild(buttonTypeProperties);
          }
          buttonTypeProperties.value = selectedButtonTypes.join(', ');
  
        });
      });
    }
  
    const imageSwatches = document.querySelectorAll('.image-swatch-label');
    let selectedImageSwatches = [];
    let imageSwatchesProperties;
  
    if (imageSwatches.length > 0) {
      imageSwatches.forEach(label => {
        label.addEventListener('click', function (e) {
          const value = e.currentTarget.innerText;
          const index = selectedImageSwatches.indexOf(value);
  
          if (index > -1) {
            // If the value is already selected, remove it from the list
            selectedImageSwatches.splice(index, 1);
            e.currentTarget.classList.remove('image-swatch-active');
          } else {
            // If the value is not selected, add it to the list
            selectedImageSwatches.push(value);
            e.currentTarget.classList.add('image-swatch-active');
          }
  
          if (!imageSwatchesProperties) {
            imageSwatchesProperties = document.createElement('input');
            imageSwatchesProperties.type = 'hidden';
            // imageSwatchesProperties.name = 'properties[image-swatches]';
            imageSwatchesProperties.name = 'properties[' + optionNameImageSwatchesAttribute + ']';
            document.body.appendChild(imageSwatchesProperties);
          }
          imageSwatchesProperties.value = selectedImageSwatches.join(', ');
  
          // console.log('Selected values:', selectedImageSwatches);
        });
      });
    }
  
  
    const colorSwatches = document.querySelectorAll('.color-swatch-label');
    let selectedColorSwatches = [];
    let colorSwatchesProperties;
  
    if (colorSwatches.length > 0) {
      colorSwatches.forEach(label => {
        label.addEventListener('click', function (e) {
          const value = e.currentTarget.innerText;
          const index = selectedColorSwatches.indexOf(value);
  
          if (index > -1) {
            // If the value is already selected, remove it from the list
            selectedColorSwatches.splice(index, 1);
            e.currentTarget.classList.remove('image-swatch-active');
          } else {
            // If the value is not selected, add it to the list
            selectedColorSwatches.push(value);
            e.currentTarget.classList.add('image-swatch-active');
          }
  
          // Update the hidden input with the selected values
          if (!colorSwatchesProperties) {
            colorSwatchesProperties = document.createElement('input');
            colorSwatchesProperties.type = 'hidden';
            // colorSwatchesProperties.name = 'properties[color-swatches]';
            colorSwatchesProperties.name = 'properties[' + optionNameColorSwatchesAttribute + ']';
            document.body.appendChild(colorSwatchesProperties);
          }
          colorSwatchesProperties.value = selectedColorSwatches.join(', ');
  
        });
      });
    }
    const addToCartButton = document.querySelector('.product-form__submit');
    if (addToCartButton) {
      addToCartButton.addEventListener('click', function (e) {
  
        if (customPropertyInput) {
          productForm.appendChild(customPropertyInput);
        } else {
          console.log('Custom property input is not defined.');
        }
  
        if (textAreaInputBox) {
          productForm.appendChild(textAreaInputBox);
        } else {
          console.log('text Area InputBox  property input is not defined.');
        }
  
        if (NumberBoxInputs) {
          productForm.appendChild(NumberBoxInputs);
        }
        else {
          console.log('NumberBoxInputs property input is not defined.');
        }
        if (checkBoxProperties) {
          productForm.appendChild(checkBoxProperties);
        }
        else {
          console.log('checkBoxProperties property input is not defined.');
        }
        if (dropDownProperties) {
          productForm.appendChild(dropDownProperties);
        }
        else {
          console.log('dropDownProperties property input is not defined.');
        }
        if (radioProperties) {
          productForm.appendChild(radioProperties);
        }
        else {
          console.log('radioProperties property input is not defined.');
        }
        if (buttonTypeProperties) {
          productForm.appendChild(buttonTypeProperties);
        }
        else {
          console.log('buttonTypeProperties property input is not defined.');
        }
        if (imageSwatchesProperties) {
          productForm.appendChild(imageSwatchesProperties);
        }
        else {
          console.log('imageSwatchesProperties property input is not defined.');
        }
        if (colorSwatchesProperties) {
          productForm.appendChild(colorSwatchesProperties);
        }
        else {
          console.log('colorSwatchesProperties property input is not defined.');
        }
      });
    }
  
  });
  