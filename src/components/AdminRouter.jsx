
import AdminBody from './admin/AdminBody'
import Skill from './admin/skill/Skill'
import Education from './admin/education/Education'
import AdminProfile from './admin/content/AdminProfile'
import Login from './admin/Login'
import ProtectRoute from './admin/ProtectRoute'
import AddSkill from './admin/skill/AddSkill'
import NpmModule from './admin/npmModule/NpmModule'
import AddNpmModule from './admin/npmModule/AddNpmModule'
import AddEducation from './admin/education/AddEducation'
import EditEducation from './admin/education/EditEducation'
import Project from './admin/project/Project'
import AddProject from './admin/project/AddProject'
import EditProject from './admin/project/EditProject'


const AdminRouter = [
    {
        path: "/admin/login",
        element: <Login />
    },
    {
        path: "/admin",
        element: <ProtectRoute />,
        children: [
            {
                element: <AdminBody />,
                children: [
                    { path: "profile", element: <AdminProfile /> },
                    { path: "skill", element: <Skill /> },
                    { path: "skill/addSkill", element: <AddSkill /> },
                    { path: "education", element: <Education /> },
                    { path: "education/addEducation", element: <AddEducation /> },
                    { path: "education/editEducation", element: <EditEducation /> },
                    { path: "project", element: <Project /> },
                    { path: "project/addProject", element: <AddProject /> },
                    { path: "project/editProject", element: <EditProject /> },
                    { path: "npmModule", element: <NpmModule /> },
                    { path: "npmModule/addNpmModule", element: <AddNpmModule /> }
                ]
            }
        ]
    }
];

export default AdminRouter;