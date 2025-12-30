import { capitalize, cloneDeep, findIndex, pull } from "lodash";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { Button, Dropdown } from "antd";
import { emptySuggestions, IMapping } from "../../store/searchSlice";
import { updateQuery } from "../../store/searchSlice";
import { fetchTracks } from "../../store/services/track";

interface ICountProps {
  type: string;
  list: Array<IMapping>;
}

const FilterList = ({ type, list }: ICountProps) => {
  const dispatch = useDispatch();
  let search = cloneDeep(useSelector((state: RootState) => state.search));
  const { store } = useSelector((state: RootState) => state.stores);

  const searchTracks = (searchItem: IMapping) => {
    const index = findIndex(search.query, (filterItem) => {
      return (
        filterItem.type === searchItem.type &&
        filterItem.value === searchItem.value
      );
    });
    if (index >= 0) {
      search.query.splice(index, 1);
    } else {
      search.query.push(searchItem);
    }
    dispatch(updateQuery(search));
    // @ts-ignore
    dispatch(fetchTracks(search));
    dispatch(emptySuggestions(true));
  };

  const searchSubTracks = (searchItem: IMapping, parent: IMapping) => {
    const cloneSearchItem = cloneDeep(searchItem);
    cloneSearchItem.type = `sub${capitalize(parent.type)}`;
    cloneSearchItem.parent = parent.value;
    cloneSearchItem.parentType = parent.type;
    searchTracks(cloneSearchItem);
  };

  const isActive = (searchItem: IMapping) => {
    const index = findIndex(search.query, (filterItem) => {
      return (
        filterItem.type === searchItem.type &&
        filterItem.value === searchItem.value
      );
    });
    const parentIndex = findIndex(search.query, (filterItem) => {
      return (
        searchItem.type === filterItem.parentType &&
        filterItem.parent === searchItem.value
      );
    });
    return index >= 0 || parentIndex >= 0;
  };

  const isSubActive = (searchItem: IMapping, type: string) => {
    const index = findIndex(search.query, (filterItem) => {
      return filterItem.type === type && filterItem.value === searchItem.value;
    });
    return index >= 0;
  };

  return (
    <div className="filter-items">
      {list.map((item: IMapping) => {
        const hasSubItems = item && item.meta && item.meta.length > 0;

        return (
          <div
            key={item.value}
            className={`subs-dropdown ${
              search.query.length > 0 && isActive(item)
                ? "filter-item-active"
                : ""
            }`}
            style={{ display: "inline-block" }}
          >
            {hasSubItems ? (
              <Dropdown
                menu={{
                  items: (item.meta || [])
                    .filter((sub) => (sub.count || sub.SFXcount || 0) > 0)
                    .map((sub) => ({
                      key: `${sub.key}-${sub.key}`,
                      label: (
                        <span
                          dangerouslySetInnerHTML={{
                            __html: `${sub.key} <span class="white-text">(${
                              sub.count || sub.SFXcount || 0
                            })</span>`,
                          }}
                        />
                      ),
                      onClick: () => searchSubTracks(sub, item),
                      className:
                        search.query.length > 0 &&
                        isSubActive(sub, `sub${capitalize(item.type)}`)
                          ? "sub-item-active"
                          : "",
                    })),
                }}
              >
                <Button
                  onClick={() => searchTracks(item)}
                  size="small"
                  className={`filter-btn filter-item ${type}-text`}
                >
                  {item.key}{" "}
                  {!store?.internal && (
                    <span>({search.isSFX ? item.SFXcount : item.count})</span>
                  )}
                </Button>
              </Dropdown>
            ) : (
              <Button
                onClick={() => searchTracks(item)}
                size="small"
                className={`filter-btn filter-item ${type}-text`}
              >
                {item.key}{" "}
                {!store?.internal && (
                  <span className="music-counters">
                    ({search.isSFX ? item.SFXcount : item.count})
                  </span>
                )}
              </Button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default FilterList;
