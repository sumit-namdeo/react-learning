import React from 'react';
import { useParams } from 'react-router-dom';

export function ProductDetail() {

    const param = useParams();
    console.log(param)

    return (
        <div>ProductDetail</div>
    )
}
