/* Here Ia m trying to mimic the api call to fetch the user details*/
interface UserDetails 
{
    name:string,
    ID:number,
    role:string
}

class BasicApiClient 
{
    protected userURL: string=""
    constructor(public baseURL: string, timeout: number) {}

    ConstructTheUserDetailUrl(userID:string)
    {
        const url:string = `${this.baseURL}/users/${userID}`
        this.userURL=url;
    } 

}
class F1_FetchUserDetails extends BasicApiClient
{
    //A child class with no constructor of its own, share the architecture
    //of the parent class
    fetchUserDetails(userURL: string): JSON//the userURL here is the value you get from the ConstructTheUserDeatialUrl
    {
        const response=fetch(userURL);
        if(!response)
        {
            throw new Error(`Http response error in calling: ${userURL}`)
        }
        const userfeed: UserDetails = response
        return userfeed;
    }
}
/*
        A Goood code design that can be used
        // 1. Define the interface contract for the expected API response shape
interface UserResponse {
  id: string;
  name: string;
  role: string;
}

// 2. Parent Class: Handles the core network connection
class BaseApiClient {
  constructor(public baseUrl: string) {}

  // We use a Generic Type Parameter <T> so this method can type-check ANY interface format
  async whoMadeTheCall<T>(userId: string): Promise<T> {
    const url = `${this.baseUrl}/users/${userId}`;
    
    // Simulating a network fetch call
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    // The data is cast to type T (the interface we pass later)
    const data: T = await response.json();
    return data;
  }
}

// 3. Child Class: Inherits the core call and processes specialized business logic
class UserProcessor extends BaseApiClient {
  
  // Custom child method to run tasks over the resulting typed object
  async processUserPermissions(userId: string): Promise<void> {
    try {
      // Execute parent method, explicitly passing the UserResponse interface type
      const user = await this.whoMadeTheCall<UserResponse>(userId);

      // TypeScript now guarantees 'user' has .id, .name, and .role
      console.log(`Processing tasks for user: ${user.name}`);
      
      if (user.role === "ADMIN") {
        console.log("Unlocking admin dashboard systems...");
      } else {
        console.log("Applying regular view restrictions.");
      }
      
    } catch (error) {
      console.error("Failed to process user data:", error);
    }
  }
}

// --- Execution Setup ---
const processor = new UserProcessor("https://mycompany.com");
processor.processUserPermissions("usr_9921");

*/