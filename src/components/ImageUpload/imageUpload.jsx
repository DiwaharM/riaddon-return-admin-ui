import React, { useState } from 'react';
import { routerConfig } from '../../config'
import  "./imageUpload.css"
const ImageUploadSetting = ({ isOpen, onClose, setValue, id, webUrl, originalName }) => {
    let data = {
        errors: {},
        error: '',
        webImageFormData: '',
        filename: '',
        base64File: '',
        originalWidth: '',
        originalHeight: '',
        id: '',
        webUrl: '',
        isLoading: false
    }
    const [state, setState] = useState(data);

    const onFileSelect = (e) => {
        try {
            const file = e.target.files[0];
            setState((prevState) => ({ ...prevState, webImageFormData: file, filename: file.name }));

            const fReader = new FileReader();
            fReader.readAsDataURL(file);

            fReader.onloadend = (_event) => {
                var img = new Image();
                img.onload = () => {
                    setState((prevState) => ({
                        ...prevState, originalWidth: img.width, originalHeight: img.height, base64File: _event.target.result
                    }));
                };
                img.src = _event.target.result;
            };
        } catch (error) {
            setState((prevState) => ({ ...prevState, filename: '', base64File: '' }));
            console.log('No file was selected...');
        }
    };
    const imageUpload = () => {
        if (state?.webImageFormData) {
            const newFormData = new FormData();
            newFormData.append('single', state.webImageFormData);

            const imageData = {
                imageId: id,
                imagePath: routerConfig.homepageImageUrl,
                width: state?.originalWidth,
                height: state?.originalHeight
            };
            if (imageData) {
                imageUploadService(newFormData, imageData)
            }
        }
    }

    const imageUploadService = async (formData, imageUpload) => {
        const dataUrl = 'resizeandcompressimage';
        const baseUrl = routerConfig.imageUploadServiceUrl;
        const queryParams = new URLSearchParams({
            width: imageUpload.width,
            height: imageUpload.height,
            imagePath: imageUpload.imagePath,
            imageId: imageUpload.imageId,
            isProduct: imageUpload.isProduct ? 'true' : 'false',
        });

        try {
            setState((prev) => ({ ...prev, isLoading: true }))
            const response = await fetch(`${baseUrl}/${dataUrl}?${queryParams}`, {
                method: 'PUT',
                body: formData,
                headers: {
                },
            });
            if (response.ok) {
                setState((prev) => ({ ...prev, isLoading: false }))
                const responseData = await response.json();
                console.log(responseData)
                originalName(responseData?.Location)
                onClose(true)
            } else {
                setState((prev) => ({ ...prev, isLoading: false }))
                console.error('Image upload failed');
            }
        } catch (error) {
            console.error('Network error:', error);
        }
    };



    const handleClose = () => {
        setState({ ...state, error: '', errors: {} });
        onClose(false);
    };
    const actionBtn = 'Upload';
    return (
        <div className={`dialog ${isOpen ? 'open' : ''}`}>
            <div className='dialogContents popup-open'>
                <div className='dialogHeader'><h3>Add Image</h3></div>
                <div className='inputImg'><input type="file" onChange={(e) => onFileSelect(e)} /></div>
                <div className='actionBox'>
                    <div>
                        <button className='saveBtn1c' onClick={imageUpload}>{actionBtn}</button>
                    </div>
                    <div>
                        <button onClick={handleClose} className='cancelBtn1c'>Cancel</button>
                    </div>
                </div>
            </div>
        </div>
    )

}

export default ImageUploadSetting;