import React from 'react'

export default function AlertCard({ result, children }) {
    return (
        <div className={`box ${result}`}>
            {children}
        </div>
    )
}
