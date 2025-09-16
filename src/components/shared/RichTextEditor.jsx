import React, { useState, useEffect, forwardRef, useMemo } from 'react';

const ReactQuill = React.lazy(() => import('react-quill'));
// import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';


const RichTexhEditor = forwardRef(({ modules, className, onChange, value, theme, placeholder, name }, ref, ) => {
  const [isClient, setIsClient] = useState(false);
//  console.log(activeTab);
  useEffect(() => {
    setIsClient(true); // This will be true once the component is mounted on the client side
   
  }, []);

  if (isClient) {
    return (
      <div className='ri-rich-text'>
        <ReactQuill
          ref={ref}
          name={name}
          value={value}
          defaultValue={null}
          modules={modules}
          placeholder={placeholder}
          className={className}
          onChange={(e) => onChange(e)}
          theme={theme}
        />
      </div>
    );
  } else {
    // Return some alternative content or loading indicator during SSR
    return <div>Loading...</div>;
  }
});

export default RichTexhEditor;