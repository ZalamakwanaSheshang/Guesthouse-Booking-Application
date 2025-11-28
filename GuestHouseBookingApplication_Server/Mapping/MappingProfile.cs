using AutoMapper;
using GuestHouseBookingApplication_Server.DTOs;
using GuestHouseBookingApplication_Server.Models;

namespace GuestHouseBookingApplication_Server.Mapping
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            // GuestHouse mapping
            CreateMap<GuestHouseDto, GuestHouse>()
                .ForMember(dest => dest.GuestHouseId, opt => opt.Ignore())
                .ReverseMap();

            // Room mapping
            CreateMap<RoomDto, Room>()
                .ForMember(dest => dest.RoomId, opt => opt.Ignore())
                .ReverseMap();

            // Bed mapping
            CreateMap<BedDto, Bed>()
                .ForMember(dest => dest.BedId, opt => opt.Ignore())
                .ReverseMap();

            // Booking mapping
            CreateMap<Booking, BookingDto>()
                .ForMember(
                    dest => dest.GuestHouseName,
                    opt => opt.MapFrom(src => src.Bed.Room.GuestHouse.GuestHouseName)
                )
                .ForMember(dest => dest.RoomNo, opt => opt.MapFrom(src => src.Bed.Room.RoomNo))
                .ForMember(dest => dest.BedNo, opt => opt.MapFrom(src => src.Bed.BedNo))
                .ReverseMap()
                .ForMember(dest => dest.Bed, opt => opt.Ignore()) // nav props ignored
                .ForMember(dest => dest.User, opt => opt.Ignore())
                .ForMember(dest => dest.BookingId, opt => opt.Ignore())
                .ReverseMap();

            // Booking Details mapping
            CreateMap<Booking, BookingDetailsDto>()
                .ForMember(
                    dest => dest.UserFirstName,
                    opt => opt.MapFrom(src => src.User.FirstName)
                )
                .ForMember(dest => dest.UserLastName, opt => opt.MapFrom(src => src.User.LastName))
                .ForMember(dest => dest.UserEmail, opt => opt.MapFrom(src => src.User.EmailId))
                .ForMember(
                    dest => dest.GuestHouseName,
                    opt => opt.MapFrom(src => src.Bed.Room.GuestHouse.GuestHouseName)
                )
                .ForMember(dest => dest.RoomName, opt => opt.MapFrom(src => src.Bed.Room.RoomName))
                .ForMember(dest => dest.BedName, opt => opt.MapFrom(src => src.Bed.BedName));

            //
            CreateMap<UpdateUserDto, User>()
                .ForAllMembers(opts => opts.Condition((src, dest, srcMember) => srcMember != null));
        }
    }
}
