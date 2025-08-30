import React from 'react';

const SectionTitel = ({heading,subHeading}) => {
    return (
        <div className='md:w-4/12 mx-auto text-center  py-5'>
            <p className='pb-2 text-yellow-600'>--- {subHeading} ---</p>
            <h3 className='text-3xl  border-y-2 py-2 uppercase'>{heading}</h3>
        </div>
    );
};

export default SectionTitel;