import React, { useState, useEffect } from 'react';
import styles from '../../common/Home.module.css';
import { useDispatch } from "react-redux";
import { deleteUser, fetchUsers } from "../../../store/action/userAppStorage";
import { Loader } from '../../common/HomeLoader';
import { useNavigate } from 'react-router-dom';
import { Error } from "../../common/Error";
import { useSelector } from "react-redux";


export const AdminUsersComponent = ({ status }) => {
    let [isLoading, setIsLoading] = useState(true)
    let [isError, setIsError] = useState(false)
    let [userList, setUserList] = useState([])
    let [filteredUsers, setfilteredUsers] = useState([])

    //initialising reduzx
    let dispatch = useDispatch()
    let navigate = useNavigate()

    let { color} = useSelector(state => state.userAuth)

    useEffect(() => {
        fetchAllUsers()
    }, [])




    let fetchAllUsers = async () => {
        setIsError(false)
        let res = await dispatch(fetchUsers())

        console.log(res)

        if (!res.bool) {
            setIsError(true)
            setIsLoading(false)
            return
        }
        //do some filtering here

        setUserList(res.message)
        setfilteredUsers(res.message)
        setIsLoading(false)
    }



    let editHandler = (id) => {
        //navigate to the next page
        navigate(`/users/${id}`)
    }


    let deleteHandler = async (id) => {
        //delete this specific case from server
        setIsError(false)
        let res = await dispatch(deleteUser(id))
        if (!res.bool) {
            setIsError(true)
            setIsLoading(false)
            return
        }

        //filtering the already list

        let filteredArray = userList.filter(data => data._id !== id)
        setUserList(filteredArray)
        setfilteredUsers(filteredArray)
        setIsLoading(false)

    }





    let searchHandler = (e) => {
        setIsLoading(true)
        if (e) {
            const newData = filteredUsers.filter((item) => {
                const itemData = item.email ? item.email : '';
                const textData = e.target.value.toLowerCase();
                return itemData.indexOf(textData) > -1;
            })
            setUserList(newData)
            setIsLoading(false)
        } else {
            setUserList(filteredUsers)
            setIsLoading(false)
        }
    }


    if (isLoading) {
        return <Loader />
    }

    if (isError) {
        return <Error />
    }


    return (<div className={styles.homeScreen} style={{ backgroundColor: color.background }}>

        <div className={styles.timeline} style={{ backgroundColor: color.background }}>
            <section className="za-page-intro">
                <div className="za-page-intro-copy">
                    <span className="za-kicker">CLIENT RELATIONSHIP MANAGEMENT</span>
                    <h2>Client directory</h2>
                    <p>Review registered clients, find an account quickly, and manage individual client records.</p>
                </div>
                <div className="za-live-indicator"><span /> Client records</div>
            </section>
            <section className="za-metric-grid" aria-label="Client directory summary">
                <article className="za-metric-card za-metric-primary"><div className="za-metric-icon"><span className="material-icons">groups</span></div><div><span>Total registered clients</span><strong>{filteredUsers.length.toLocaleString()}</strong><small>All client records returned by the service</small></div></article>
                <article className="za-metric-card"><div className="za-metric-icon"><span className="material-icons">manage_search</span></div><div><span>Visible results</span><strong>{userList.length.toLocaleString()}</strong><small>Matching the current search</small></div></article>
                <article className="za-metric-card"><div className="za-metric-icon"><span className="material-icons">shield</span></div><div><span>Search field</span><strong className="za-metric-status">Email</strong><small>Current directory search criterion</small></div></article>
            </section>
            <section className="za-data-section">
              <div className="za-data-heading"><div><span className="za-kicker">DIRECTORY</span><h3>Registered clients</h3><p>Search by email to locate a client record.</p></div><span className="za-record-count">{userList.length} shown</span></div>
            <div className={styles.filter}>
                <div className={styles.searchContainer}>
                    <div className={styles.searchBar}>
                        < input className={styles.input} placeholder='search by email' onChange={searchHandler} />
                        <span className='material-icons'>
                            search
                        </span>

                    </div>
                </div>
            </div>
            <div className={styles.tableContainer} >

                {userList.length === 0 && <div className={styles.emptyContainer}>
                    <p>No registered users</p>
                </div>}

                {userList.length !== 0 && <table>
                    <tbody>
                        <tr>
                            <td>
                                Email
                            </td>
                            <td>
                                First Name
                            </td>

                            <td>
                                Phone Number

                            </td>


                            <td>
                                Country

                            </td>

                            <td>
                                Delete
                            </td>

                            <td>
                                Edit
                            </td>

                        </tr>




                        {userList.map(data => <tr key={data._id}  >
                            <td>
                                {data.email}
                            </td>
                            <td>
                                {data.firstName}

                            </td>

                            <td>
                                {data.phoneNumber}

                            </td>

                            <td>
                                {data.country}

                            </td>

                            <td onClick={() => deleteHandler(data._id)}>
                                <span className='material-icons'> delete</span>
                            </td>

                            <td onClick={() => editHandler(data._id)}>
                                <span className='material-icons'> edit</span>
                            </td>
                        </tr>)}


                    </tbody>
                </table>}

            </div>
            </section>
        </div>



    </div>)
}
