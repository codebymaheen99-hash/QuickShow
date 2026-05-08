import React, { useState, useEffect } from 'react';
import { dummyShowsData } from '../../assets/assets';
import Loading from '../../components/Loading';
import Title from '../../components/admin/Title';
import { dateFormat } from '../../lib/dateFormat';

const ListShows = () => {
    const currency = import.meta.env.VITE_CURRENCY || '$';

  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data on component mount
  useEffect(() => {
    getAllShows();
  }, []);

  const getAllShows = async () => {
    try {
      setLoading(true);

      // Dummy data for now (aap baad mein API call kar sakte ho)
      const dummyData = [{
        movie: dummyShowsData[0],
        showDateTime: "2025-06-30T02:30:00.000Z",
        showPrice: 59,
        occupiedSeats: {
          A1: "user_1",
          B1: "user_2",
          C1: "user_3"
        }
      }];

      setShows(dummyData);
    } catch (error) {
      console.error("Error fetching shows:", error);
      setShows([]);
    } finally {
      setLoading(false);
    }
  };

  // Loading State
  if (loading) {
    return <Loading />;
  }

  return (
    <>
      <Title text1="List" text2="Shows" />

      <div className="max-w-4xl mt-6 overflow-x-auto">
        <table className="w-full border-collapse rounded-md overflow-hidden text-nowrap">
          <thead>
            <tr className="bg-primary/20 text-left text-white">
              <th className="p-2 font-medium pl-5">Movie Name</th>
              <th className="p-2 font-medium pl-5">Show Time</th>
              <th className="p-2 font-medium pl-5">Total Bookings</th>
              <th className="p-2 font-medium pl-5">Earning</th>
            </tr>
          </thead>
          <tbody className="text-sm font-light">
            {shows.length > 0 ? (
              shows.map((show, index) => {
                const totalBookings = Object.keys(show.occupiedSeats || {}).length;
                const earning = totalBookings * show.showPrice;

                return (
                  <tr 
                    key={index} 
                    className="border-b border-primary/10 bg-primary/5 even:bg-primary/10 hover:bg-primary/10"
                  >
                    <td className="p-2 min-w-[250px] pl-5">{show.movie?.title || 'N/A'}</td>
                    <td className="p-2 min-w-[180px] pl-5">
                      {dateFormat(show.showDateTime)}
                    </td>
                    <td className="p-2 pl-5">{totalBookings}</td>
                    <td className="p-2 pl-5">
                      {currency} {earning}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="4" className="p-8 text-center text-gray-400">
                  No shows found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ListShows;