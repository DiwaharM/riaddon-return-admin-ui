import React, { useEffect, useState } from "react";
import style from "./dashboard.module.scss";
import { useNavigate } from "react-router-dom";
import { getAllCountsOrderStatus, getRecentlyActivityNotes } from "./functionality";
import LoadingIcon from "../shared/loading-icon/loading-icon.jsx";

const Dashboard = () => {

    const initialState = {
        orderStatusDetails:[],
        notes:[],
        isLoading: false,
    };


    const [state, setState] = useState(initialState);

    console.log("Dashboard",state)



    const navigate = useNavigate();

    useEffect(() => {
        getAllCountsOrderStatus(setState)
        getRecentlyActivityNotes(setState)

    }, []);

  return (
    
    <div className={style.dashboard}>
      <h1 className={style.title}>Dashboard</h1>
      
      <div className={style.statsContainer}>
        <div className={style.statBox}>
          {/* <div className={style.icon}>🛒</div> */}
          <h2 className={style.total}>Total Returns</h2>
          <p className={style.amount}>{state?.orderStatusDetails?.returnCompletedCount || 0}</p>
        </div>
        <div className={style.statBox}>
          {/* <div className={style.icon}>🛒</div> */}
          <h2 className={style.total}>Total Exchanges</h2>
          <p className={style.amount}>{state?.orderStatusDetails?.exchangeCompletedCount || 0}</p>
        </div>
      </div>
      
      <div className={style.flexActivityandContainer}>
      <div className={style.returnsContainer}>
        <h2>Manage Your Returns</h2>
        <p>Manage returns through these status shortcuts or <span className={style.viewAll} onClick={() => navigate('/returns')}>view all returns</span></p>
        <div className={style.returnItem}>
          <div className={style.icon}>⏳</div>
          <p className={style.description}>{state?.orderStatusDetails?.orderStatusOpenCount || 0}</p>
          <p className={style.description}>Pending requests to approve</p>

          <div onClick={() => navigate('/returns?tabName=open')} className={style.action}>→</div>
        </div>

        <div className={style.returnItem}>
          <div className={style.icon}>🚚</div>
          <p className={style.description}>{state?.orderStatusDetails?.orderStatusInprogressCount || 0}</p>
          <p className={style.description}>Return shipments in transit</p>

          <div onClick={() => navigate('/returns?tabName=in-progress')} className={style.action}>→</div>
        </div>

        <div className={style.returnItem}>
          <div className={style.icon}>✅</div>
          <p className={style.description}>{state?.orderStatusDetails?.orderStatusReceivedCount || 0}</p>
          <p className={style.description}>Received shipments to resolve</p>
          <div onClick={() => navigate('/returns?tabName=received')} className={style.action}>→</div>
        </div>
      </div>

      <div className={style.container}>
      <h3 className={style.titleNotes}>
        Recent Activity <span className={style.today}></span>
      </h3>
      <div className={style.activitiesList}>
        {state?.notes && state?.notes?.map((activity, index) => (
          <div key={index} className={style.activity}>
            <div className={style.time}>{activity.creationDate}</div>
            <div className={style.indicator}></div>
            <div className={style.details}>
              <p className={style.descriptionNotes}>
                <span className={style.activityId}>{activity?.returnOrderNumber}</span> : {activity?.message}
              </p>
              <p className={style.by}>By {activity?.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
    {state?.isLoading && <LoadingIcon />}

    </div>
  );
};

export default Dashboard;
