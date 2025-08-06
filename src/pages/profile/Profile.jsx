import "./profile.css";
import Topbar from "../../components/topbar/Topbar";
import Sidebar from "../../components/sidebar/Sidebar";
import Feed from "../../components/feed/Feed";
import Rightbar from "../../components/rightbar/Rightbar";

const Profile = () => {
  return (
    <>
      <Topbar />
      <div className="profile">
        <Sidebar />

        <div className="profileRight">

          <div className="profileRightTop">
            <div className="profileCover">
              <img className="profileCoverImg" src="assets/post/3.jpeg" alt="" />
              <img className="profileUserImg" src="assets/person/7.jpeg" alt="" />
            </div>
            <div className="profileInfo">
              <h4 className="profileInfoName">Olanrewaju Ademola</h4>
              <span className="profileInfoDesc">It's a good day!</span>
            </div>
          </div>

          <div className="profileRightBottom">
            <Feed />
            {/* "profile here is just to indicate that this page is for profile viewing, you can put anything in it." */}
            <Rightbar profile/>
          </div>

        </div>
      </div>
    </>
  )
}

export default Profile
