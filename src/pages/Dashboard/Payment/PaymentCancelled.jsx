import React from 'react';
import { Link } from 'react-router';

const PaymentCancelled = () => {
    return (
        <div>
            <h2 className="text-4xl text-red-500">Payment is cancelled. Please try again</h2>
            <Link to={'/dashboard/my-parcels'}>
            
            <button className='btn btn-primary text-red-600'>Try agian</button>
            </Link>
        </div>
    );
};

export default PaymentCancelled;