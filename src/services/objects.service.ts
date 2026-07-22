import instance_api from "@/services/api";
import {
  ObjectsTatbleResponse,
  ObjectsResponse,
  ObjectDataType,
} from "@/types/objects.type";
class ObjectsService {
  url: string = "products";

  async getObject(id?: string[]) {
    return await instance_api.get<ObjectsTatbleResponse>(this.url.concat(""), {
      params: id,
    });
  }

  async getObjectOne(id: string) {
    return await instance_api.get<ObjectsResponse>(`${this.url}/${id}`);
  }

  async createObject(data: ObjectDataType) {
    return (await instance_api.post<ObjectsResponse>(this.url, data)).data;
  }

  async deleteObject(id: number) {
    return await instance_api.delete(`${this.url}/${id}`);
  }
}

export default ObjectsService;