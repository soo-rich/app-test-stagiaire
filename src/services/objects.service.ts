import instance_api from "@/services/api";
import {
  ObjectsTatbleResponse,
  ObjectsResponse,
  ObjectDataType,
  UpdateDataType,
} from "@/types/objects.type";
class ObjectsService {
  url: string = "products";

  async getObject(id?: string[]) {
    return await instance_api.get<ObjectsTatbleResponse>(this.url.concat(""), {
      params: id,
    });
  }

  async getObjectOne(id: number) {
    return (await instance_api.get<ObjectsResponse>(`${this.url}/${id}`)).data;
  }

  async createObject(data: ObjectDataType) {
    return (await instance_api.post<ObjectsResponse>(this.url, data)).data;
  }

  async updateProd(id: number, data: UpdateDataType): Promise<ObjectsResponse> {
    return (await instance_api.patch(`${this.url}/${id}`, data)).data;
  }

  async deleteObject(id: number) {
    return await instance_api.delete(`${this.url}/${id}`);
  }
}

export default ObjectsService;