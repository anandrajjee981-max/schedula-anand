import { CurrentUserPayload } from "./auth.type";
declare global{
namespace Express{
interface Request{
    user?:CurrentUserPayload
}
}


}