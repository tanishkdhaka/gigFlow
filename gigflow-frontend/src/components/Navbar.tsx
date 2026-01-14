import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { useAuth } from "@/context/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "./ui/navigation-menu";



function Navbar() {
  const navigate = useNavigate();

  const {user,loading} = useAuth();
  if (loading) {
    return null; 
  }

  return (
    <div className="flex fixed w-screen md:p-6 p-4 justify-between items-center ">
      <div onClick={()=>navigate('/')}  className="text-green-600 cursor-pointer md:text-3xl font-bold">GigFlow</div>


      {user ? (
        <div className="flex items-center gap-2">
         

<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger className="md:w-30 w-27" >
      
          <Avatar >
  <AvatarImage sizes="small" src="https://github.com/evilrabbit.png" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>
      </NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink className="md:w-30 w-23">{user.name}</NavigationMenuLink>
        <NavigationMenuLink onClick={()=>navigate('/createGig')} className="">Create Gig</NavigationMenuLink>
        <NavigationMenuLink onClick={()=>navigate('/yourGigs')} className="">Your Gigs</NavigationMenuLink>
       
        <NavigationMenuLink onClick={()=>navigate('/notification')} className="">Notifications</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
        </div>
      ) : (
      <div className="flex gap-2">
          <Button className="bg-blue-600" onClick={() => navigate("/login")}>
          Login
        </Button>
        <Button className="bg-green-600" onClick={() => navigate("/register")}>
          Register
        </Button>
      </div>
      )}
    </div>
  );
}

export default Navbar;
