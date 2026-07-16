export type ObjectsTatbleResponse = ObjectsResponse[]

export type ObjectsResponse = {
  id: string
  name: string
  data: Data|null
}

type Data =  {
  Generation?: string
  Price?: string
  Capacity?: string
  "Screen size"?: number
  Color?: string
  Description?: string
  "Strap Colour"?: string
  "Case Size"?: string
  year?: number
  price?: number
  "CPU model"?: string
  "Hard disk size"?: string
  generation?: string
  color?: string
  "capacity GB"?: number
  capacity?: string
}
