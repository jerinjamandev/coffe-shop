import React from 'react';
import { Link, useLoaderData } from 'react-router';

const Coffedetails = () => {
    const coffe = useLoaderData()
    console.log(coffe);

    return (

        <div>

            <div className='my-6 mx-auto w-[70%]'>
            <Link to={'/'}><button className="btn btn-primary">back to home</button></Link>
             </div>

            <div className="flex items-center justify-center mx-auto w-[70%] bg-gray-200 shadow-sm">
                <figure>
                    <img
                        src={coffe.photo}
                        alt="Movie" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title text-3xl">Niceties</h2>
                    <p className='text-xl'>name:{coffe.name}</p>
                    <p className='text-xl'>catagory:{coffe.catagory}</p>
                    <p className='text-xl'>price:{coffe.price}tk</p>
                    <p className='text-xl'>test:{coffe.test}</p>
                    <div className="card-actions justify-end">
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Coffedetails;