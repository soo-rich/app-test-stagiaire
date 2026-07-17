import instance_api from "@/services/api";
import { ObjectsTatbleResponse, ObjectsResponse } from "@/types/objects.type";
class ObjectsService {
  url: string = "objects";

  async getObject(id?: string[]) {
    return await instance_api.get<ObjectsTatbleResponse>(this.url, {
      params: id,
    });
  }

  async getObjectOne(id: string) {
    return await instance_api.get<ObjectsResponse>(`${this.url}/${id}`);
  }
}

export default ObjectsService;